#import <UIKit/UIKit.h>
#import <QuartzCore/QuartzCore.h>
#import "WiFiCycle.h"

// A user-visible switch in SpringBoard. No sockets, packet processing, URL
// handlers, other app integrations or writes on install. Main-thread use only.
@protocol IWFSystem <NSObject>
+ (instancetype)sharedInstance;
- (BOOL)isUILocked;
- (BOOL)wiFiEnabled;
- (BOOL)isWiFiEnabled;
- (BOOL)isWiFiPowered;
- (void)setWiFiEnabled:(BOOL)on;
- (void)setWiFiPowered:(BOOL)on;
@end

static id<IWFSystem> IWFShared(NSString *name) {
    Class<IWFSystem> type = (Class<IWFSystem>)NSClassFromString(name);
    if (![type respondsToSelector:@selector(sharedInstance)]) return nil;
    return [type sharedInstance];
}
static BOOL IWFUnlocked(void) {
    @try {
        id<IWFSystem> lock = IWFShared(@"SBLockScreenManager");
        return [lock respondsToSelector:@selector(isUILocked)] && ![lock isUILocked];
    } @catch (NSException *exception) { return NO; }
}

static WFPower IWFRead(BOOL *canWrite) {
    if (canWrite) *canWrite = NO;
    @try {
        id<IWFSystem> wifi = IWFShared(@"SBWiFiManager");
        BOOL on;
        if ([wifi respondsToSelector:@selector(wiFiEnabled)]) on = [wifi wiFiEnabled];
        else if ([wifi respondsToSelector:@selector(isWiFiEnabled)]) on = [wifi isWiFiEnabled];
        else if ([wifi respondsToSelector:@selector(isWiFiPowered)]) on = [wifi isWiFiPowered];
        else return WFUnknown;
        if (canWrite) *canWrite = [wifi respondsToSelector:@selector(setWiFiEnabled:)] ||
                                  [wifi respondsToSelector:@selector(setWiFiPowered:)];
        return on ? WFOn : WFOff;
    } @catch (NSException *exception) { return WFUnknown; }
}
static void IWFRequest(WFPower state) {
    if (state == WFUnknown || (state == WFOff && !IWFUnlocked())) return;
    @try {
        id<IWFSystem> wifi = IWFShared(@"SBWiFiManager");
        if ([wifi respondsToSelector:@selector(setWiFiEnabled:)]) [wifi setWiFiEnabled:(state == WFOn)];
        else if ([wifi respondsToSelector:@selector(setWiFiPowered:)]) [wifi setWiFiPowered:(state == WFOn)];
    } @catch (NSException *exception) {
        // A write is never assumed successful. The state machine verifies it.
    }
}

@interface IWFWindow : UIWindow
@end
@implementation IWFWindow
- (BOOL)canBecomeKeyWindow { return NO; }
- (UIView *)hitTest:(CGPoint)point withEvent:(UIEvent *)event {
    UIView *v = [super hitTest:point withEvent:event];
    UIView *root = self.rootViewController.viewIfLoaded;
    if (!v || !root || v == self || v == root || ![v isDescendantOfView:root]) return nil;
    return IWFUnlocked() ? v : nil;
}
@end

@interface IWFBubble : UIButton
@property(nonatomic) CGPoint anchor;
@property(nonatomic) int ticks;
@property(nonatomic) NSInteger mode;
@end
@implementation IWFBubble
@end

static UIColor *IWFTeal(void) { return [UIColor colorWithRed:.29 green:.92 blue:.81 alpha:1]; }
static UIColor *IWFInk(void) { return [UIColor colorWithRed:.034 green:.064 blue:.106 alpha:.97]; }
static NSString *IWFTime(int ticks) { return [NSString stringWithFormat:@"%d,%d s", ticks / 10, ticks % 10]; }
static double IWFNow(void) { return NSProcessInfo.processInfo.systemUptime; }
static CGFloat IWFBound(CGFloat a, CGFloat lo, CGFloat hi) {
    return isfinite(a) ? MAX(lo, MIN(a, hi)) : lo;
}

@interface IWFPanel : UIViewController {
    NSMutableArray<IWFBubble *> *_bubbles;
    IWFBubble *_selected;
    NSUserDefaults *_prefs;
    UIView *_card;
    UILabel *_title, *_status, *_duration, *_hint;
    UIButton *_plus, *_minus, *_reset, *_dismiss;
    UISwitch *_power;
    UISlider *_slider;
    UISegmentedControl *_mode;
    NSTimer *_heartbeat;
    WFCycle _cycle;
    BOOL _pollPending;
    BOOL _unlocked;
    WFPower _last;
}
- (void)refresh;
- (void)sceneClosing;
@end

@implementation IWFPanel
- (UILabel *)label:(CGFloat)size bold:(BOOL)bold {
    UILabel *label = [UILabel new];
    label.textColor = UIColor.whiteColor;
    label.font = [UIFont systemFontOfSize:size weight:bold ? UIFontWeightSemibold : UIFontWeightRegular];
    label.adjustsFontSizeToFitWidth = YES;
    label.minimumScaleFactor = .78;
    [_card addSubview:label];
    return label;
}
- (UIButton *)action:(NSString *)title selector:(SEL)selector {
    UIButton *button = [UIButton buttonWithType:UIButtonTypeSystem];
    [button setTitle:title forState:UIControlStateNormal];
    button.titleLabel.font = [UIFont systemFontOfSize:14 weight:UIFontWeightSemibold];
    button.titleLabel.adjustsFontSizeToFitWidth = YES;
    button.tintColor = IWFTeal();
    button.backgroundColor = [UIColor colorWithWhite:1 alpha:.08];
    button.layer.cornerRadius = 13;
    [button addTarget:self action:selector forControlEvents:UIControlEventTouchUpInside];
    [_card addSubview:button];
    return button;
}
- (void)viewDidLoad {
    [super viewDidLoad];
    self.view.backgroundColor = UIColor.clearColor;
    self.overrideUserInterfaceStyle = UIUserInterfaceStyleDark;
    _prefs = [[NSUserDefaults alloc] initWithSuiteName:@"com.tuan2319v.infinity.wifibutton"];
    _last = WFUnknown;
    _bubbles = [NSMutableArray new];
    _card = [UIView new];
    _card.backgroundColor = IWFInk();
    _card.accessibilityIdentifier = @"InfinityWiFiSettings";
    _card.layer.cornerRadius = 23;
    _card.layer.cornerCurve = kCACornerCurveContinuous;
    _card.layer.borderWidth = 1;
    _card.layer.borderColor = [IWFTeal() colorWithAlphaComponent:.3].CGColor;
    _card.hidden = YES;
    [self.view addSubview:_card];
    _title = [self label:16 bold:YES];
    _hint = [self label:12 bold:NO];
    _hint.textAlignment = NSTextAlignmentCenter;
    _hint.textColor = UIColor.lightGrayColor;
    _hint.text = @"Kéo để di chuyển · Nhấn giữ để sửa";
    _dismiss = [self action:@"Xong" selector:@selector(closePanel)];
    _status = [self label:13 bold:NO];
    _status.numberOfLines = 2;
    _power = [UISwitch new];
    _power.onTintColor = IWFTeal();
    _power.accessibilityLabel = @"Wi-Fi hệ thống";
    [_power addTarget:self action:@selector(flip) forControlEvents:UIControlEventValueChanged];
    [_card addSubview:_power];
    _mode = [[UISegmentedControl alloc] initWithItems:@[@"Mở bảng", @"Bật / tắt", @"Hẹn giờ"]];
    [_mode addTarget:self action:@selector(editMode) forControlEvents:UIControlEventValueChanged];
    [_card addSubview:_mode];
    _duration = [self label:16 bold:YES];
    _duration.font = [UIFont monospacedDigitSystemFontOfSize:16 weight:UIFontWeightSemibold];
    _duration.textColor = IWFTeal();
    _slider = [UISlider new];
    _slider.maximumValue = 50;
    _slider.minimumTrackTintColor = IWFTeal();
    _slider.accessibilityLabel = @"Thời gian tắt Wi-Fi";
    [_slider addTarget:self action:@selector(slide) forControlEvents:UIControlEventValueChanged];
    [_slider addTarget:self action:@selector(save) forControlEvents:UIControlEventTouchUpInside |
        UIControlEventTouchUpOutside | UIControlEventTouchCancel];
    [_card addSubview:_slider];
    _reset = [self action:@"Tắt tạm thời" selector:@selector(cycle)];
    _reset.backgroundColor = IWFTeal();
    [_reset setTitleColor:IWFInk() forState:UIControlStateNormal];
    _plus = [self action:@"+ Nút" selector:@selector(add)] ;
    _minus = [self action:@"Xóa" selector:@selector(removeSelected)];
    _minus.tintColor = UIColor.systemRedColor;
    for (id record in [_prefs arrayForKey:@"buttons"]) {
        if (![record isKindOfClass:NSDictionary.class] || _bubbles.count >= 5) continue;
        BOOL valid = YES;
        for (NSString *key in @[@"x",@"y",@"mode",@"ticks"])
            if (![record[key] isKindOfClass:NSNumber.class]) valid = NO;
        if (!valid) continue;
        IWFBubble *bubble = [self makeBubble];
        bubble.anchor = CGPointMake(IWFBound([record[@"x"] doubleValue], 0, 1),
                                    IWFBound([record[@"y"] doubleValue], 0, 1));
        bubble.ticks = WFClamp([record[@"ticks"] intValue]);
        bubble.mode = MIN(2, MAX(0, [record[@"mode"] integerValue]));
    }
    if (!_bubbles.count) [self makeBubble];
    [self.view bringSubviewToFront:_card];
    _unlocked = IWFUnlocked();
    self.view.hidden = !_unlocked;
    [self refresh];
    __weak IWFPanel *weak = self;
    _heartbeat = [NSTimer timerWithTimeInterval:1.5 repeats:YES block:^(NSTimer *timer) {
        IWFPanel *panel = weak;
        if (!panel) { [timer invalidate]; return; }
        [panel refresh];
    }];
    _heartbeat.tolerance = .35;
    [NSRunLoop.mainRunLoop addTimer:_heartbeat forMode:NSRunLoopCommonModes];
}
- (void)sceneClosing {
    [_heartbeat invalidate];
    // If the window scene is torn down during a timed action, the timer
    // must never be the only owner of the outstanding restore request.
    if (_cycle.phase == WFDown || _cycle.phase == WFWaiting || _cycle.phase == WFRestoring) {
        IWFRequest(WFOn);
    }
}
- (void)dealloc { [_heartbeat invalidate]; }
- (IWFBubble *)makeBubble {
    IWFBubble *bubble = [[IWFBubble alloc] initWithFrame:CGRectMake(0, 0, 54, 54)];
    bubble.ticks = 8;
    bubble.anchor = CGPointMake(.96, .28 + _bubbles.count * .14);
    bubble.layer.cornerRadius = 27;
    bubble.layer.borderWidth = 1.5;
    bubble.layer.shadowColor = UIColor.blackColor.CGColor;
    bubble.layer.shadowOffset = CGSizeMake(0, 3);
    bubble.layer.shadowOpacity = .26;
    bubble.layer.shadowRadius = 4;
    bubble.titleLabel.font = [UIFont monospacedDigitSystemFontOfSize:12 weight:UIFontWeightBold];
    bubble.accessibilityHint = @"Giữ để tùy chỉnh, kéo để di chuyển";
    [bubble addTarget:self action:@selector(tap:) forControlEvents:UIControlEventTouchUpInside];
    [bubble addGestureRecognizer:[[UIPanGestureRecognizer alloc] initWithTarget:self action:@selector(drag:)]];
    [bubble addGestureRecognizer:[[UILongPressGestureRecognizer alloc] initWithTarget:self action:@selector(hold:)]];
    [_bubbles addObject:bubble];
    [self.view insertSubview:bubble belowSubview:_card];
    return bubble;
}
- (void)save {
    NSMutableArray *list = [NSMutableArray new];
    for (IWFBubble *item in _bubbles) {
        [list addObject:@{@"x":@(item.anchor.x), @"y":@(item.anchor.y),
                          @"ticks":@(item.ticks), @"mode":@(item.mode)}];
    }
    [_prefs setObject:list forKey:@"buttons"];
}
- (void)closePanel {
    _card.hidden = YES;
    _selected = nil;
    [self save];
}
- (void)editMode {
    _selected.mode = _mode.selectedSegmentIndex;
    [self save];
    [self refresh];
}
- (void)slide {
    _selected.ticks = WFClamp((int)lroundf(_slider.value));
    _slider.value = (float)_selected.ticks;
    [self render:_last writable:_power.enabled];
    [self save];
}
- (void)open:(IWFBubble *)item {
    if (!item || !IWFUnlocked()) return;
    _selected = item;
    _mode.selectedSegmentIndex = item.mode;
    _slider.value = item.ticks;
    _card.hidden = NO;
    [self.view setNeedsLayout];
    [self refresh];
}
- (void)hold:(UILongPressGestureRecognizer *)g {
    if (g.state == UIGestureRecognizerStateBegan) [self open:(IWFBubble *)g.view];
}
- (void)tap:(IWFBubble *)item {
    if (!IWFUnlocked()) return;
    if (!_card.hidden) {
        if (_selected == item) [self closePanel];
        else [self open:item];
        return;
    }
    if (item.mode == 0 || _cycle.phase != WFIdle) { [self open:item]; return; }
    [self begin:item timed:item.mode == 2];
}
- (void)add {
    if (_bubbles.count >= 5) return;
    IWFBubble *b = [self makeBubble];
    [self separate:b];
    [self save];
    [self open:b];
}
- (void)removeSelected {
    if (!_selected || _bubbles.count <= 1) return;
    [_selected removeFromSuperview];
    [_bubbles removeObject:_selected];
    [self closePanel];
    [self refresh];
}
- (CGRect)available {
    return CGRectInset(UIEdgeInsetsInsetRect(self.view.bounds, self.view.safeAreaInsets), 7, 7);
}
- (CGPoint)center:(IWFBubble *)item {
    CGRect a = [self available];
    return CGPointMake(a.origin.x + 27 + MAX(0,a.size.width - 54) * item.anchor.x,
                       a.origin.y + 27 + MAX(0,a.size.height - 54) * item.anchor.y);
}
- (void)separate:(IWFBubble *)item {
    CGRect a = [self available];
    int nx = MAX(1, (int)((a.size.width-54)/60)), ny = MAX(1, (int)((a.size.height-54)/60));
    CGPoint preferred = item.anchor, best = preferred;
    CGFloat dist = CGFLOAT_MAX;
    for (int i=-1; i<=(nx+1)*(ny+1)-1; ++i) {
        item.anchor = i<0 ? preferred : CGPointMake((i%(nx+1))/(double)nx, (i/(nx+1))/(double)ny);
        CGPoint pt = [self center:item];
        BOOL freeSpot = YES;
        for (IWFBubble *other in _bubbles) {
            if (other == item) continue;
            CGPoint o = [self center:other];
            if (hypot(pt.x-o.x, pt.y-o.y)<55) { freeSpot=NO; break; }
        }
        if (!freeSpot) continue;
        CGFloat d = hypot(preferred.x-item.anchor.x,preferred.y-item.anchor.y);
        if (d<dist) { dist=d; best=item.anchor; }
        if (d==0) break;
    }
    item.anchor = best;
}
- (void)drag:(UIPanGestureRecognizer *)g {
    IWFBubble *b = (IWFBubble *)g.view;
    CGPoint d = [g translationInView:self.view];
    [g setTranslation:CGPointZero inView:self.view];
    CGRect a = [self available];
    b.anchor = CGPointMake(IWFBound(b.anchor.x+d.x/MAX(1,a.size.width-54),0,1),
                           IWFBound(b.anchor.y+d.y/MAX(1,a.size.height-54),0,1));
    if (g.state == UIGestureRecognizerStateEnded || g.state == UIGestureRecognizerStateCancelled) {
        [self separate:b]; [self save];
    }
    [self.view setNeedsLayout];
}
- (void)viewDidLayoutSubviews {
    [super viewDidLayoutSubviews];
    for (IWFBubble *b in _bubbles) b.center = [self center:b];
    if (!_selected) return;
    CGRect a = [self available];
    CGPoint p = _selected.center;
    CGFloat w=MIN(304, a.size.width), h=MIN(258, a.size.height);
    CGFloat x = p.x<CGRectGetMidX(a) ? p.x+34 : p.x-34-w;
    CGFloat y = p.y-h/2;
    if (a.size.width-w < 68) {
        x=CGRectGetMidX(a)-w/2;
        y=p.y<CGRectGetMidY(a) ? p.y+34 : p.y-h-34;
    }
    _card.frame = CGRectMake(IWFBound(x,a.origin.x,CGRectGetMaxX(a)-w),
                             IWFBound(y,a.origin.y,CGRectGetMaxY(a)-h),w,h);
    _title.frame=CGRectMake(15,5,w-90,40);
    _dismiss.frame=CGRectMake(w-68,6,59,37);
    _status.frame=CGRectMake(15,46,w-86,41);
    _power.frame=CGRectMake(w-65,50,51,31);
    _mode.frame=CGRectMake(12,93,w-24,32);
    _duration.frame=CGRectMake(15,131,72,36);
    _slider.frame=CGRectMake(87,129,w-103,40);
    _reset.frame=CGRectMake(12,174,w-139,44);
    _plus.frame=CGRectMake(w-121,174,58,44);
    _minus.frame=CGRectMake(w-58,174,46,44);
    _hint.frame=CGRectMake(10,221,w-20,30);
}
- (void)flip {
    // UISwitch animates before its action. Check against the last displayed
    // state to avoid flipping an externally changed setting back.
    BOOL desired = _power.on;
    _power.on = _last == WFOn;
    if (!IWFUnlocked() || _cycle.phase != WFIdle) return;
    BOOL writable = NO;
    WFPower current = IWFRead(&writable);
    if (!writable || current != _last) { [self refresh]; return; }
    IWFRequest(WFBegin(&_cycle,current,desired ? WFOn : WFOff,false,0,IWFNow()));
    [self refresh];
}
- (void)cycle {
    if (!IWFUnlocked()) return;
    if (_cycle.phase == WFWaiting) {
        IWFRequest(WFRestore(&_cycle,IWFNow()));
        [self refresh];
    } else if (_selected && _cycle.phase == WFIdle) {
        [self begin:_selected timed:YES];
    }
}
- (void)begin:(IWFBubble *)item timed:(BOOL)timed {
    BOOL writable=NO;
    WFPower current=IWFRead(&writable);
    if (!writable || (timed && current != WFOn)) { [self open:item]; return; }
    WFPower goal = timed || current == WFOn ? WFOff : WFOn;
    IWFRequest(WFBegin(&_cycle,current,goal,timed,item.ticks,IWFNow()));
    [self refresh];
}
- (void)refresh {
    BOOL unlocked = IWFUnlocked();
    if (!unlocked && _unlocked) [self closePanel];
    _unlocked = unlocked;
    self.view.hidden = !unlocked;
    if (!unlocked && _cycle.phase == WFIdle) return;
    if (!unlocked && _cycle.phase == WFWaiting)
        IWFRequest(WFRestore(&_cycle, IWFNow()));
    BOOL writable=NO;
    WFPower observed=IWFRead(&writable);
    WFPhase prior = _cycle.phase;
    IWFRequest(WFStep(&_cycle,observed,IWFNow()));
    if (!unlocked && _cycle.phase == WFWaiting)
        IWFRequest(WFRestore(&_cycle, IWFNow()));
    if (_cycle.phase != WFIdle && !_pollPending) {
        _pollPending = YES;
        __weak IWFPanel *weak=self;
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW,50*NSEC_PER_MSEC),dispatch_get_main_queue(),^{
            IWFPanel *panel=weak;
            if (panel) { panel->_pollPending=NO; [panel refresh]; }
        });
    }
    _last=observed;
    if (prior != WFIdle && _cycle.phase == WFIdle && _cycle.result != WFVerified &&
        !_selected && unlocked) {
        [self open:_bubbles.firstObject];
        return;
    }
    if (_cycle.phase == WFIdle && observed == WFOn && _cycle.result == WFNotRestored)
        _cycle.result = WFVerified;
    [self render:observed writable:writable];
}
- (void)render:(WFPower)state writable:(BOOL)writable {
    BOOL idle=_cycle.phase==WFIdle;
    BOOL waiting=_cycle.phase==WFWaiting;
    int left = (int)ceil(MAX(0, _cycle.deadline-IWFNow())*10);
    BOOL bad = !writable || state == WFUnknown;
    UIColor *tint = (!idle || bad || _cycle.result == WFNotRestored) ? UIColor.systemOrangeColor :
                    state == WFOn ? IWFTeal() : UIColor.lightGrayColor;
    NSString *readout=state == WFUnknown ? @"Chưa đọc được Wi-Fi" :
                      state == WFOn ? @"Wi-Fi đang bật" : @"Wi-Fi đang tắt";
    if (!idle) {
        if (waiting) readout = [@"Bật lại sau " stringByAppendingString:IWFTime(left)];
        else readout = _cycle.goal == WFOn ? @"Đang xác nhận bật…" : @"Đang xác nhận tắt…";
    } else if (_cycle.result == WFNotRestored) readout=@"Chưa xác nhận bật lại. Kiểm tra Cài đặt → Wi-Fi.";
    else if (bad) readout=@"Máy chưa hỗ trợ công tắc Wi-Fi này.";
    else if (_cycle.result == WFRejected) readout=@"Không đổi được. Kiểm tra Cài đặt → Wi-Fi.";
    else if (_cycle.result == WFRecovered) readout=@"Wi-Fi đang bật. Chưa xác nhận được bước tắt.";
    NSInteger index=0;
    for (IWFBubble *b in _bubbles) {
        ++index;
        NSString *s = b.mode==2 ? IWFTime(b.ticks) : (b.mode==1 ? @"Wi-Fi" : @"WF");
        if (waiting) s = IWFTime(left);
        else if (!idle) s=@"…";
        else if (bad || _cycle.result==WFNotRestored) s=@"WF ?";
        [b setTitle:s forState:UIControlStateNormal];
        b.layer.borderColor = tint.CGColor;
        BOOL lit = state == WFOn && idle && !bad;
        b.backgroundColor = lit ? tint : IWFInk();
        [b setTitleColor:lit?IWFInk():tint forState:UIControlStateNormal];
        b.accessibilityLabel = [NSString stringWithFormat:@"Nút %ld, %@",(long)index,s];
        b.accessibilityValue = readout;
    }
    if (!_selected) return;
    _title.text = [NSString stringWithFormat:@"∞   Wi-Fi   ·   %lu",(unsigned long)([_bubbles indexOfObject:_selected]+1)];
    _status.text = readout;
    _status.textColor = tint;
    _power.hidden=state==WFUnknown;
    _power.enabled=idle&&!bad;
    _power.on=state==WFOn;
    _duration.text=IWFTime(_selected.ticks);
    _slider.accessibilityValue=_duration.text;
    _mode.enabled=_slider.enabled=idle;
    _plus.enabled=idle&&_bubbles.count<5;
    _minus.enabled=idle&&_bubbles.count>1;
    _reset.enabled=waiting||(idle&&state==WFOn&&writable);
    _reset.alpha=_reset.enabled ? 1 : .42;
    [_reset setTitle:waiting ? @"Bật lại ngay" : @"Tắt tạm thời" forState:UIControlStateNormal];
}
@end

static IWFWindow *panelWindow;
static void IWFInstall(void) {
    if (panelWindow) return;
    UIApplication *app=UIApplication.sharedApplication;
    if (!app) return;
    UIWindowScene *candidate=nil;
    for (UIScene *scene in app.connectedScenes) {
        if (![scene isKindOfClass:UIWindowScene.class]) continue;
        UIWindowScene *w=(UIWindowScene *)scene;
        if (w.screen != UIScreen.mainScreen) continue;
        candidate=w;
        if (w.activationState==UISceneActivationStateForegroundActive) break;
    }
    // Some SpringBoard versions expose a legacy application without scenes.
    if (candidate) {
        panelWindow=[[IWFWindow alloc] initWithWindowScene:candidate];
        panelWindow.frame = candidate.coordinateSpace.bounds;
    }
    else panelWindow=[[IWFWindow alloc] initWithFrame:UIScreen.mainScreen.bounds];
    panelWindow.backgroundColor=UIColor.clearColor;
    panelWindow.windowLevel=UIWindowLevelStatusBar+1;
    panelWindow.rootViewController=[IWFPanel new];
    panelWindow.hidden=NO;
    // Never take keyboard focus. Only the visible controls can receive input.
}

__attribute__((constructor)) static void IWFStartup(void) {
    @autoreleasepool {
        if (![NSBundle.mainBundle.bundleIdentifier isEqualToString:@"com.apple.springboard"]) return;
        NSNotificationCenter *center=NSNotificationCenter.defaultCenter;
        for (NSString *name in @[UIApplicationDidFinishLaunchingNotification, UISceneDidActivateNotification]) {
            [center addObserverForName:name object:nil queue:NSOperationQueue.mainQueue
                usingBlock:^(NSNotification *note) { dispatch_async(dispatch_get_main_queue(), ^{ IWFInstall(); }); }];
        }
        [center addObserverForName:UISceneDidDisconnectNotification object:nil queue:NSOperationQueue.mainQueue
            usingBlock:^(NSNotification *note) {
                if (panelWindow.windowScene && panelWindow.windowScene==note.object) {
                    [(IWFPanel *)panelWindow.rootViewController sceneClosing];
                    panelWindow.hidden=YES;
                    panelWindow.windowScene=nil;
                    panelWindow=nil;
                    dispatch_after(dispatch_time(DISPATCH_TIME_NOW,NSEC_PER_SEC),dispatch_get_main_queue(), ^{ IWFInstall(); });
                }
            }];
        dispatch_after(dispatch_time(DISPATCH_TIME_NOW,3*NSEC_PER_SEC),dispatch_get_main_queue(), ^{ IWFInstall(); });
    }
}
