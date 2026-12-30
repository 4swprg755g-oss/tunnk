"""Generate unsigned Apple Shortcuts templates locally. No network calls."""
import plistlib
import sys
import uuid
from pathlib import Path

def token(payload):
    return dict(WFSerializationType="WFTextTokenAttachment", Value=payload)

def make(name, switch=None):
    prefix = "is.workflow.actions."
    actions = []
    def tag():
        return str(uuid.uuid5(uuid.NAMESPACE_URL, name + "/" + str(len(actions)))).upper()
    def append(identifier, output=None, **args):
        if output:
            args["UUID"] = tag()
        actions.append(dict(WFWorkflowActionIdentifier=prefix+identifier,
                            WFWorkflowActionParameters=args))
        if output:
            return token(dict(Type="ActionOutput", OutputName=output, OutputUUID=args["UUID"]))
    def branch(value, condition, **params):
        group = tag()
        append("conditional", GroupingIdentifier=group, WFControlFlowMode=0,
               WFInput=dict(Type="Variable", Variable=value), WFCondition=condition, **params)
        return group
    def end(group):
        return append("conditional", "If Result", GroupingIdentifier=group, WFControlFlowMode=2)
    def wifi(enabled):
        append("wifi.set", OnValue=enabled, operation="Set")

    if switch is None:
        # An integer 0..50 is portable across decimal-comma/decimal-dot locales.
        # When launched from AssistiveTouch without input, use one second.
        source = token(dict(Type="ExtensionInput"))
        group = branch(source, 100)
        append("number", "Number", WFNumberActionNumber=source)
        append("conditional", GroupingIdentifier=group, WFControlFlowMode=1)
        append("number", "Number", WFNumberActionNumber=10)
        ticks = end(group)
        duration = append("math", "Calculation Result", WFInput=ticks, WFMathOperation="÷", WFMathOperand=10)
        # Even a launch by a different application may only request 0..5 s.
        upper = branch(duration, 3, WFNumberValue=5)
        lower = branch(duration, 1, WFNumberValue=0)
        wifi(False)
        wait = branch(duration, 2, WFNumberValue=0)
        append("delay", WFDelayTime=duration)
        end(wait)
        wifi(True)
        end(lower)
        end(upper)
    else:
        wifi(switch)
    return dict(WFWorkflowName=name, WFWorkflowActions=actions,
                WFWorkflowHasShortcutInputVariables=switch is None,
                WFWorkflowMinimumClientVersion=900, WFWorkflowMinimumClientVersionString="900",
                WFWorkflowClientVersion="2600.0.2", WFWorkflowTypes=[],
                WFWorkflowInputContentItemClasses=["WFStringContentItem","WFNumberContentItem"],
                WFWorkflowIcon=dict(WFWorkflowIconGlyphNumber=59511,WFWorkflowIconStartColor=463140863))

def generate(folder):
    folder.mkdir(parents=True, exist_ok=True)
    for suffix,state in [("",None),(" On",True),(" Off",False)]:
        name = "Infinity WiFi"+suffix
        raw = plistlib.dumps(make(name,state), fmt=plistlib.FMT_BINARY)
        assert plistlib.loads(raw) == make(name,state)
        (folder/(name+".shortcut")).write_bytes(raw)

if __name__=="__main__":
    generate(Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent/"Unsigned")
