function draw_planet () {
    for (let sx = 0; sx <= 4; sx++) {
        for (let sy = 0; sy <= 4; sy++) {
            tx = px + (sx - 2)
            ty = py + (sy - 2)
            tile = Math.abs(tx * 43 + ty * 73 + seed) % 23
            if (tile == 0) {
                led.plotBrightness(sx, sy, 70)
            } else if (tile == 1) {
                led.plotBrightness(sx, sy, 160)
            } else {
                led.unplot(sx, sy)
            }
        }
    }
    led.plotBrightness(2, 2, 255)
}
function planet_land () {
    music.play(music.createSoundExpression(WaveShape.Noise, 2696, 868, 0, 255, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
    draw_planet()
}
function tilt_move () {
    dx = 0
    dy = 0
    if (input.runningTime() - last_move > move_delay) {
        if (input.acceleration(Dimension.X) < 0 - deadzone) {
            dx += -1
        } else if (input.acceleration(Dimension.X) > deadzone) {
            dx += 1
        }
        if (input.acceleration(Dimension.Y) < 0 - deadzone) {
            dy += -1
        } else if (input.acceleration(Dimension.Y) > deadzone) {
            dy += 1
        }
        if (dx != 0 || dy != 0) {
            if (state == "PLANET") {
                tx = px + dx
                ty = py + dy
                tile = Math.abs(tx * 43 + ty * 73 + seed) % 23
                if (tile != 0) {
                    px += dx
                    py += dy
                    last_move = input.runningTime()
                    draw_planet()
                }
            } else if (state == "SPACE") {
                gx += dx
                gy += dy
                last_move = input.runningTime()
                draw_space()
            }
        }
    }
}
input.onButtonPressed(Button.AB, function () {
    if (state == "SPACE") {
        tile = Math.abs(gx * 37 + gy * 91) % 23
        if (tile == 0) {
            seed = Math.abs(gx * 131 + gy * 257)
            if (seed / 11 % 23 == 0) {
                seed += 1
            }
            px = 0
            py = 0
            state = "PLANET"
            planet_land()
        }
    }
})
function draw_space () {
    for (let sx = 0; sx <= 4; sx++) {
        for (let sy = 0; sy <= 4; sy++) {
            tx = gx + (sx - 2)
            ty = gy + (sy - 2)
            tile = Math.abs(tx * 37 + ty * 91) % 23
            if (tile == 0) {
                led.plotBrightness(sx, sy, 255)
            } else if (tile == 1) {
                led.plotBrightness(sx, sy, 60)
            } else {
                led.unplot(sx, sy)
            }
        }
    }
    led.plotBrightness(2, 2, 255)
}
let gy = 0
let gx = 0
let dy = 0
let dx = 0
let seed = 0
let tile = 0
let py = 0
let ty = 0
let px = 0
let tx = 0
let last_move = 0
let state = ""
let move_delay = 0
let deadzone = 0
deadzone = 250
move_delay = 300
state = "SPACE"
last_move = 0
draw_space()
basic.forever(function () {
    tilt_move()
})
