def tilt_move():
    global dx
    if input.acceleration(Dimension.X) < parse_float("-" + str(deadzone)):
        dx += -1
    elif input.acceleration(Dimension.X) > deadzone:
        dx += 1
dx = 0
deadzone = 0
deadzone = 250
move_delay = 300
state = "SPACE "

def on_forever():
    tilt_move()
basic.forever(on_forever)
