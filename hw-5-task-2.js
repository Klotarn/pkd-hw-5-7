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
                alpha_of(src[y][x]));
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
            dest[y][x] = src[HEIGHT - (y + 1)][x];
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
        const row = []; // Creates a new Pixel
        img[i] = row;
        for (let j = 0; j < width; j = j + 1) {
            row[j] = [];
            set_rgba(row[j], 255, 255, 255, 255);
        }
    }
    return img;
}

/**
 * Stacks the images produced by two filters one on top of another.
 * @param {function} filter1 - filter to apply on the top
 * @param {function} filter2 - filter to apply on the bottom
 * @returns {function} Returns a function that applies the filters.
 */
function stack(filter1, filter2) {
    // Applies the stack funtions with the given filters
    function stack_filter(src, dest) {
        const top_img = make_image(WIDTH, HEIGHT);
        const bottom_img = make_image(WIDTH, HEIGHT);

        filter1(src, top_img);
        filter2(src, bottom_img);

        for (let y = 0; y < HEIGHT / 2; y = y + 1) {
            const y1 = y;
            const y2 = y + HEIGHT / 2;

            for (let x = 0; x < WIDTH; x = x + 1) {
                dest[y1][x] = top_img[y * 2][x];
                dest[y2][x] = bottom_img[y * 2][x];
            }
        }
    }

    return stack_filter;
}

/**
 * Zooms into an image by a given factor.
 * @precondition factor > 0
 * @param {number} factor - specifies how much to zoom in
 * @returns {function} Returns a function that takes a source and destination
 *     image and applies the zoom.
 */
function zoom(factor) {
    // Applies the zoom with the given factor
    function zoom_filter(src, dest) {
        const center_y = math_floor(HEIGHT / 2);
        const center_x = math_floor(WIDTH / 2);

        for (let y = 0; y < HEIGHT; y = y + 1) {
            const dy = y - center_y;
            const offset_y = dy / factor;
            const source_y = math_floor(center_y + offset_y);

            for (let x = 0; x < WIDTH; x = x + 1) {
                const dx = x - center_x;
                const offset_x = dx / factor;
                const source_x = math_floor(center_x + offset_x);

                dest[y][x] = src[source_y][source_x];
            }
        }
    }

    return zoom_filter;
}

/**
 * Shows the result of two filters side-by-side.
 *
 * @param {function} filter1 - filter to apply on the left
 * @param {function} filter2 - filter to apply on the right
 * @returns {function} Returns a function that applies the filters.
 */
function beside(filter1, filter2) {
    // Applies the beside funciton with the given filters
    function beside_filter(src, dest) {
        const left_img = make_image(WIDTH, HEIGHT);
        const right_img = make_image(WIDTH, HEIGHT);

        filter1(src, left_img);
        filter2(src, right_img);

        for (let y = 0; y < HEIGHT; y = y + 1) {
            for (let x = 0; x < WIDTH / 2; x = x + 1) {
                const x1 = x;
                const x2 = x + WIDTH / 2;

                dest[y][x1] = left_img[y][x * 2];
                dest[y][x2] = right_img[y][x * 2];
            }
        }
    }

    return beside_filter;
}


// install_filter(zoom(3));
install_filter(stack(beside(flip_vertically, color_rotate),
    beside(copy_image, zoom(2))));

// comment to use your video
use_image_url("https://upload.wikimedia.org/wikipedia/commons/3/31/William_Shakespeare_1609.jpg");

// do not modify
set_dimensions(WIDTH, HEIGHT);
keep_aspect_ratio(true);
set_fps(FPS);
start();