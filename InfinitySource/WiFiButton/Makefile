ARCHS = arm64e
TARGET = iphone:clang:latest:16.0
THEOS_PACKAGE_SCHEME = rootless
include $(THEOS)/makefiles/common.mk
TWEAK_NAME = InfinityWiFi
InfinityWiFi_FILES = InfinityWiFi.m
InfinityWiFi_FRAMEWORKS = UIKit Foundation QuartzCore CoreGraphics
InfinityWiFi_CFLAGS = -fobjc-arc -fvisibility=hidden -Wno-deprecated-declarations
include $(THEOS_MAKE_PATH)/tweak.mk
