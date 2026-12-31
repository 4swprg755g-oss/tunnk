#include "../WiFiCycle.h"
#include <assert.h>
#include <stdio.h>

int main(void) {
    WFCycle c = {0};
    assert(WFBegin(&c, WFUnknown, WFOff, true, 1, 0) == WFUnknown && c.result == WFUnavailable);
    assert(WFBegin(&c, WFOff, WFOff, true, 5, 0) == WFUnknown && c.phase == WFIdle);
    assert(WFClamp(-1)==0 && WFClamp(51)==50);
    for (int t = 0; t <= 50; t++) {
        assert(WFBegin(&c, WFOn, WFOff, true, t, 0) == WFOff);
        assert(WFBegin(&c, WFOn, WFOff, true, 3, 0) == WFUnknown);
        assert(WFStep(&c, WFOn, .35) == WFUnknown && c.phase == WFDown);
        if (t == 0) assert(WFStep(&c, WFOff, 1) == WFOn);
        else {
            assert(WFStep(&c, WFOff, 1) == WFUnknown && c.phase == WFWaiting);
            assert(WFStep(&c, WFOff, 1+t/10.0-.001) == WFUnknown);
            assert(WFStep(&c, WFOff, 1+t/10.0) == WFOn);
        }
        assert(WFStep(&c, WFOn, 7) == WFUnknown && c.result == WFVerified && c.phase == WFIdle);
        assert(WFStep(&c, WFOff, 8) == WFUnknown);
    }
    WFBegin(&c, WFOn, WFOff, true, 20, 0);
    WFStep(&c, WFOff, 1);
    assert(WFStep(&c, WFOn, 1.2)==WFUnknown && c.phase==WFIdle);
    WFBegin(&c, WFOn, WFOff, true, 20, 0);
    assert(WFStep(&c, WFUnknown, 2.01)==WFOn);
    WFStep(&c, WFOn, 2.3);
    assert(c.result==WFRecovered);
    WFBegin(&c, WFOn, WFOff, true, 20, 0);
    WFStep(&c, WFOff, 1);
    assert(WFRestore(&c, 1.2) == WFOn && WFRestore(&c, 1.3)==WFUnknown);
    assert(WFStep(&c, WFOff, 3.21)==WFOn);
    assert(WFStep(&c, WFUnknown, 5.3)==WFUnknown && c.result==WFNotRestored);
    assert(WFBegin(&c, WFOff, WFOn, false, 30, 0)==WFOn);
    WFStep(&c, WFOff, 2.1);
    assert(c.result==WFRejected && c.phase==WFIdle);
    WFBegin(&c, WFOn, WFOff, false, 30, 0);
    WFStep(&c, WFOff, 0.1);
    assert(c.result==WFVerified && c.phase==WFIdle);
    puts("PASS 51 intervals, unknown/off guards, manual switching, reset, retry, early restore, no overlapping requests");
}
