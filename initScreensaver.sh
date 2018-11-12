#!/usr/bin/env bash
sleep 60
export DISPLAY=:0.0

# disable dpms
xset -dpms

# set screensaver to blank the monitor
xset s blank

# set screensaver timeout to 5000 seconds and cycle tp 10000 seconds
xset s 5000 10000

# activate screensaver (don't wait for timeout)
xset s activate
