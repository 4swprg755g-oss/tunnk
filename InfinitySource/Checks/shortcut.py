"""Validate the generated binary plists and dry-run the subset of actions used here."""
import plistlib
from pathlib import Path

def inspect(name):
    with (Path(__file__).resolve().parents[1]/"WiFi"/"Unsigned"/(name+".shortcut")).open("rb") as f:
        template = plistlib.load(f)
    assert template["WFWorkflowName"] == name
    return [(step["WFWorkflowActionIdentifier"].removeprefix("is.workflow.actions."),
             step["WFWorkflowActionParameters"]) for step in template["WFWorkflowActions"]]

def evaluate(steps, value):
    variables = {}
    stack = []
    active = True
    actions = []
    last = None

    def read(token):
        if isinstance(token, (float, int)):
            return token
        assert token["WFSerializationType"]=="WFTextTokenAttachment"
        content = token["Value"]
        if content["Type"] == "ExtensionInput":
            return value
        return variables[content["OutputUUID"]]

    for action, args in steps:
        if action == "conditional":
            mode = args["WFControlFlowMode"]
            group = args["GroupingIdentifier"]
            if mode == 0:
                test = False
                if active:
                    given = read(args["WFInput"]["Variable"])
                    code = args["WFCondition"]
                    if code == 100:
                        test = given is not None and given != ""
                    else:
                        limit = args["WFNumberValue"]
                        test = {1:given>=limit,2:given>limit,3:given<=limit}[code]
                stack.append((group,active,test))
                active = active and test
            elif mode == 1:
                key,outer,test = stack[-1]
                assert key == group
                active = outer and not test
            elif mode == 2:
                key,active,_ = stack.pop()
                assert key == group
            else:
                raise ValueError(mode)
        elif not active:
            continue
        elif action == "number":
            last = float(read(args["WFNumberActionNumber"]))
        elif action == "math":
            assert args["WFMathOperation"] == "÷"
            last = read(args["WFInput"]) / args["WFMathOperand"]
        elif action == "wifi.set":
            actions.append("on" if args["OnValue"] else "off")
        elif action == "delay":
            actions.append(read(args["WFDelayTime"]))
        else:
            raise ValueError(action)
        if "UUID" in args:
            variables[args["UUID"]] = last
    assert not stack
    return actions

timer = inspect("Infinity WiFi")
for i in range(51):
    assert evaluate(timer,str(i)) == ["off"] + ([i / 10] if i else []) + ["on"]
assert evaluate(timer,None) == ["off",1,"on"]
assert evaluate(timer,51) == [] and evaluate(timer,-1) == []
assert evaluate(inspect("Infinity WiFi On"),None) == ["on"]
assert evaluate(inspect("Infinity WiFi Off"),None) == ["off"]
print("PASS 3 plists, timer branches, fallback and range")
