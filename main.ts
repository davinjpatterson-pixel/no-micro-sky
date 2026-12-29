function tilt_move () {
    dx = 0
    dy = 0
    if (input.acceleration(Dimension.X) < parseFloat("-" + deadzone)) {
        dx += -1
        last_move = input.runningTime()
    } else if (input.acceleration(Dimension.X) > deadzone) {
        dx += 1
        last_move = input.runningTime()
    }
    if (input.acceleration(Dimension.Y) < parseFloat("-" + deadzone)) {
        dy += -1
        last_move = input.runningTime()
    } else if (input.acceleration(Dimension.Y) > deadzone) {
        dy += 1
        last_move = input.runningTime()
    }
    if (input.runningTime() - last_move > move_delay) {
        if (dy != 0 || dy != 0) {
            if (state == "PLANET") {
            	
            } else if (state == "SPACE") {
                gx += dx
                gy += dy
            }
        }
    }
}
function draw_space () {
    led.plot(2, 2)
}
let gy = 0
let gx = 0
let dy = 0
let dx = 0
let last_move = 0
let state = ""
let move_delay = 0
let deadzone = 0
deadzone = 250
move_delay = 300
state = "SPACE "
last_move = 0
basic.forever(function () {
    tilt_move()
    if (state == "SPACE") {
        draw_space()
    }
})
