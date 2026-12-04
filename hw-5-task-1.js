// AI-POLICY:START
//  L0 - no generative AI has been used to produce this submission
// AI-POLICY:END

const WIDTH = 400;
const HEIGHT = 300;
const FPS = 15;

/**
 * Swaps the color channels of an image: R -> G -> B -> R.
 * @param {array} src - contains the source image
 * @param {array} dest - array where the channel-changed image is copied into
 */
function color_rotate(src, dest) {
    for (let y = 0; y < HEIGHT; y = y + 1) {
        for (let x = 0; x < WIDTH; x = x + 1) {
            set_rgba(dest[y][x],
                     blue_of(src[y][x]),
                     red_of(src[y][x]),
                     green_of(src[y][x]),
                     255);
        }
    }
}

/**
 * Vertically flips an image.
 * @param {array} src - contains the source image
 * @param {array} dest - array where the flipped source image is copied into
 */
function flip_vertically(src, dest) {
    for (let y = 0; y < HEIGHT; y = y + 1) {
        for (let x = 0; x < WIDTH; x = x + 1) {
            const source_y = HEIGHT - 1 - y;

            set_rgba(dest[y][x],
                     red_of(src[source_y][x]),
                     green_of(src[source_y][x]),
                     blue_of(src[source_y][x]),
                     255);
        }
    }
}

/**
 * Creates an image with given dimensions with each pixel having maximal
 * intensity of red, green and blue.
 * @param {number} width - width of the image to be generated
 * @param {number} height - height of the image to be generated
 * @returns {array} Returns a 3 dimensional array representing the image
 */
function make_image(width, height) {
    const img = [];
    for (let i = 0; i < height; i = i + 1) {
        const row = [];
        img[i] = row;
        for (let j = 0; j < width; j = j + 1) {
            row[j] = [];
            set_rgba(row[j], 255, 255, 255, 255);
        }
    }
    return img;
}

/**
 * Overlays a crosshair pattern over the image in src and writes the result
 * into dest.
 *
 * @param {array} src - input image
 * @param {array} dest - output image
 */
function crosshair(src, dest) {
    const center_x = math_floor(WIDTH / 2);
    const center_y = math_floor(HEIGHT / 2);

    for (let y = 0; y < HEIGHT; y = y + 1) {
        for (let x = 0; x < WIDTH; x = x + 1) {
            const dx = x - center_x;
            const dy = y - center_y;
            const distance = math_sqrt(dx * dx + dy * dy);
            const band = math_floor(distance / 25);

            set_rgba(dest[y][x],
                     red_of(src[y][x]),
                     green_of(src[y][x]),
                     blue_of(src[y][x]),
                     255);

            if (x === center_x || y === center_y) {
                set_rgba(dest[y][x], 255, 0, 0, 255);
            }
            if (band % 2 === 1) {
                set_rgba(dest[y][x],
                         red_of(dest[y][x]) / 2,
                         green_of(dest[y][x]) / 2,
                         (blue_of(dest[y][x]) + 255) / 2,
                         255);
            } 
        }
    }
}

/**
 * Applies two filters one after another.
 *
 * @param {function} filter1 - filter to apply first
 * @param {function} filter2 - filter to apply second
 * @returns {function} Returns a function that takes a source and destination
 *   image and applies the filters in the destination.
 */
function compose(filter1, filter2) {
    function combined_filter(src, dest) {
        const temp = make_image(WIDTH, HEIGHT);

        filter1(src, temp);

        filter2(temp, dest);
    }
    return combined_filter;
}

// Test one filter at a time:
install_filter(crosshair);
// install_filter(compose(flip_vertically, color_rotate));

// comment the following line to use your video feed:
use_image_url(
    "https://upload.wikimedia.org/wikipedia/commons/3/31/William_Shakespeare_1609.jpg");

// do not modify the following:
set_dimensions(WIDTH, HEIGHT);
keep_aspect_ratio(true);
set_fps(FPS);
start();
