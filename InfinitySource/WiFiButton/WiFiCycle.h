#pragma once
#include <stdbool.h>

// Pure, single-writer state machine. All timestamps use monotonic seconds.
typedef enum { WFUnknown = -1, WFOff = 0, WFOn = 1 } WFPower;
typedef enum { WFIdle, WFManual, WFDown, WFWaiting, WFRestoring } WFPhase;
typedef enum { WFReady, WFVerified, WFUnavailable, WFRejected, WFNotRestored, WFRecovered } WFResult;
typedef struct {
    WFPhase phase;
    WFPower goal;
    WFResult result;
    double deadline;
    int ticks;                  // tenths of a second
    int retries;
    bool uncertain;
} WFCycle;

static inline int WFClamp(int ticks) { return ticks < 0 ? 0 : ticks > 50 ? 50 : ticks; }

// A returned WFUnknown means no write. A command must be followed by readback.
static inline WFPower WFBegin(WFCycle *c, WFPower current, WFPower want,
                              bool timed, int ticks, double now) {
    if (c->phase != WFIdle) return WFUnknown;
    if (current == WFUnknown || want == WFUnknown) {
        c->result = WFUnavailable;
        return WFUnknown;
    }
    if (timed && (current != WFOn || want != WFOff)) {
        c->result = WFRejected;
        return WFUnknown;
    }
    if (want == current) { c->result = WFVerified; return WFUnknown; }
    *c = (WFCycle){ .phase = timed ? WFDown : WFManual, .goal = want,
                    .deadline = now + 2.0, .ticks = WFClamp(ticks) };
    return want;
}

static inline WFPower WFRestore(WFCycle *c, double now) {
    if (c->phase != WFDown && c->phase != WFWaiting) return WFUnknown;
    c->phase = WFRestoring;
    c->goal = WFOn;
    c->deadline = now + 2.0;
    return WFOn;
}

static inline WFPower WFStep(WFCycle *c, WFPower state, double now) {
    switch (c->phase) {
        case WFIdle: break;
        case WFManual:
            if (state == c->goal || now >= c->deadline) {
                c->phase = WFIdle;
                c->result = state == c->goal ? WFVerified :
                            state == WFUnknown ? WFUnavailable : WFRejected;
            }
            break;
        case WFDown:
            if (state == WFOff) {
                c->phase = WFWaiting;
                c->deadline = now + c->ticks / 10.0;
                if (!c->ticks) return WFRestore(c, now);
            } else if (now >= c->deadline) {
                c->uncertain = true;
                return WFRestore(c, now);
            }
            break;
        case WFWaiting:
            if (state == WFOn) {
                // The user already turned it back on. Never issue a second OFF.
                c->phase = WFIdle;
                c->result = WFVerified;
            } else if (now >= c->deadline) return WFRestore(c, now);
            break;
        case WFRestoring:
            if (state == WFOn) {
                c->phase = WFIdle;
                c->result = c->uncertain ? WFRecovered : WFVerified;
            } else if (now >= c->deadline) {
                if (!c->retries) {
                    c->retries++;
                    c->deadline = now + 2.0;
                    return WFOn;
                }
                c->phase = WFIdle;
                c->result = WFNotRestored;
            }
            break;
    }
    return WFUnknown;
}
