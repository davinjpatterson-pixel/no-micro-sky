def draw_planet():
    global tx, ty, tile
    basic.clear_screen()
    for sx in range(5):
        for sy in range(5):
            tx = gx + (sx - 2)
            ty = gy + (sy - 2)
            tile = abs(tx * 37 + ty * 91) % 23
            if tile == 0:
                led.plot_brightness(sx, sy, 70)
            elif tile == 1:
                led.plot_brightness(sx, sy, 160)
            else:
                led.unplot(sx, sy)
    led.plot_brightness(2, 2, 255)
def planet_land():
    music.play(music.create_sound_expression(WaveShape.NOISE,
            2696,
            868,
            0,
            255,
            500,
            SoundExpressionEffect.NONE,
            InterpolationCurve.LINEAR),
        music.PlaybackMode.UNTIL_DONE)
    basic.show_string("LANDED")
    draw_planet()
def tilt_move():
    global dx, dy, px, py, last_move, gx, gy
    dx = 0
    dy = 0
    if input.running_time() - last_move > move_delay:
        if input.acceleration(Dimension.X) < 0 - deadzone:
            dx += -1
        elif input.acceleration(Dimension.X) > deadzone:
            dx += 1
        if input.acceleration(Dimension.Y) < 0 - deadzone:
            dy += -1
        elif input.acceleration(Dimension.Y) > deadzone:
            dy += 1
        if dx != 0 or dy != 0:
            if state == "PLANET":
                px += dx
                py += dy
                last_move = input.running_time()
                draw_planet()
            elif state == "SPACE":
                gx += dx
                gy += dy
                last_move = input.running_time()
                draw_space()

def on_button_pressed_ab():
    global tile, seed, px, py, state
    if state == "SPACE":
        tile = abs(tx * 37 + ty * 91) % 23
        if tile == 0:
            seed = abs(gx * 131 + gy * 257)
            px = 0
            py = 0
            state = "PLANET"
            planet_land()
input.on_button_pressed(Button.AB, on_button_pressed_ab)

def draw_space():
    global tx, ty, tile
    basic.clear_screen()
    for sx2 in range(5):
        for sy2 in range(5):
            tx = gx + (sx2 - 2)
            ty = gy + (sy2 - 2)
            tile = abs(tx * 37 + ty * 91) % 23
            if tile == 0:
                led.plot_brightness(sx2, sy2, 255)
            elif tile == 1:
                led.plot_brightness(sx2, sy2, 60)
    led.plot_brightness(2, 2, 255)
seed = 0
py = 0
px = 0
dy = 0
dx = 0
tile = 0
gy = 0
ty = 0
gx = 0
tx = 0
last_move = 0
state = ""
move_delay = 0
deadzone = 0
deadzone = 250
move_delay = 300
state = "SPACE"
last_move = 0
draw_space()

def on_forever():
    tilt_move()
basic.forever(on_forever)
