// AI-POLICY:START
//  L1 - generative AI has been used as support, but no AI output is included in the submission
//      Tools/functions used (list): Claude
//      Purpose (select all that apply): Understanding
//      Brief description (2-5 sentences): 
//          Jesper used Claude to understand concepts from the lecture.
// AI-POLICY:END

// Pre-defined: sine_stream(frequency, sample_rate)
//              play_samples(stream, seconds, sample_rate)

/**
 * Add corresponding samples of two infinite streams.
 * 
 * @param {stream} xs - the first stream of samples.
 * @param {stream} ys - the second stream of samples.
 * 
 * @returns an infinite stream where each sample is the sum of the two
 *      corresponding samples in xs and ys.
 */
function mix_streams(xs, ys) {
    return pair(head(xs) + head(ys),
        () => mix_streams(stream_tail(xs), stream_tail(ys)));
}

/**
 * Construct a normalized chord stream from a finite frequency list.
 * 
 * @param {List} freqiencies - a list of frequencies from which to make a chord.
 * @param {number} sample_rate - the number of samples per second
 * 
 * @returns a stream representing a chord made up of the frequencies provided.
 * 
 * @preconditions frequencies is either null, empty or has non-negative
 *      elements.
 *      sample_rate > 0
 */
function make_chord(frequencies, sample_rate) {
    if (is_null(frequencies)) {
        return sine_stream(0, sample_rate);
    }

    const sine_streams = map(f => sine_stream(f, sample_rate), frequencies);

    const frequencies_count = length(sine_streams);

    // Mix all streams together
    const mixed_stream = accumulate((xs, ys) =>
        mix_streams(xs, ys), head(sine_streams), tail(sine_streams));

    // Divide each sample by amount of frequencies to adjust for volume
    return stream_map(sample => sample / frequencies_count, mixed_stream);
}

// Uncomment after completing the functions to hear a C-major chord.
const sample_rate = 8000;
// To play a simple sine wave
// play_samples(sine_stream(440, sample_rate), 2, sample_rate);
// play_samples(sine_stream(400, sample_rate), 2, sample_rate);

const chord = make_chord(list(261.63, 329.63, 392.00), sample_rate);
const quiet_chord = stream_map(sample => 0.25 * sample, chord);
play_samples(quiet_chord, 2, sample_rate);