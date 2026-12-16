// Pre-defined: sine_stream(frequency, sample_rate)
//              play_samples(stream, seconds, sample_rate)

/**
 * Add corresponding samples of two infinite streams.
 * Complete the documentation and implementation.
 */
function mix_streams(xs, ys) {
    // your code goes here
    return pair(head(xs) + head(ys),
        () => mix_streams(stream_tail(xs), stream_tail(ys)));
}

/**
 * Construct a normalized chord stream from a finite frequency list.
 * Complete the documentation and implementation.
 */
function make_chord(frequencies, sample_rate) {
    // your code goes here
    let sine_streams = map(f => sine_stream(f, sample_rate), frequencies);

    if (is_null(sine_streams)) {
        sine_streams = list(sine_stream(0, sample_rate));
    }
    const frequencies_count = length(sine_streams);

    const mixed_stream = accumulate((xs, ys) => mix_streams(xs, ys), head(sine_streams), tail(sine_streams)); // this might be list, not stream

    const divided = stream_map(el => el/frequencies_count, mixed_stream);

    return divided;
}

// Uncomment after completing the functions to hear a C-major chord.
const sample_rate = 8000;
// To play a simple sine wave
// play_samples(sine_stream(440, sample_rate), 2, sample_rate);
// play_samples(sine_stream(400, sample_rate), 2, sample_rate);
//
const chord = make_chord(list(261.63, 329.63, 392.00), sample_rate);
const quiet_chord = stream_map(sample => 0.25 * sample, chord);
play_samples(quiet_chord, 2, sample_rate);

// const empty = make_chord(null, sample_rate);