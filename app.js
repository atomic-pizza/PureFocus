let audioCtx = null;

let whiteGain = null;
let brownGain = null;

let whiteProcessor = null;
let brownProcessor = null;

function startAudio() {

    if (audioCtx) return;

    audioCtx =
        new (window.AudioContext ||
        window.webkitAudioContext)();

    // --------------------
    // WHITE NOISE
    // --------------------

    whiteProcessor =
        audioCtx.createScriptProcessor(
            4096,
            1,
            1
        );

    whiteProcessor.onaudioprocess =
        function(e) {

            const output =
                e.outputBuffer.getChannelData(0);

            for (
                let i = 0;
                i < output.length;
                i++
            ) {
                output[i] =
                    Math.random() * 2 - 1;
            }
        };

    whiteGain =
        audioCtx.createGain();

    whiteGain.gain.value =
        document.getElementById(
            "whiteVolume"
        ).value;

    whiteProcessor.connect(
        whiteGain
    );

    whiteGain.connect(
        audioCtx.destination
    );

    // --------------------
    // BROWN NOISE
    // --------------------

    let lastOut = 0;

    brownProcessor =
        audioCtx.createScriptProcessor(
            4096,
            1,
            1
        );

    brownProcessor.onaudioprocess =
        function(e) {

            const output =
                e.outputBuffer.getChannelData(0);

            for (
                let i = 0;
                i < output.length;
                i++
            ) {

                const white =
                    Math.random() * 2 - 1;

                output[i] =
                    (
                        lastOut +
                        (0.02 * white)
                    ) / 1.02;

                lastOut =
                    output[i];

                output[i] *= 3.5;
            }
        };

    brownGain =
        audioCtx.createGain();

    brownGain.gain.value =
        document.getElementById(
            "brownVolume"
        ).value;

    brownProcessor.connect(
        brownGain
    );

    brownGain.connect(
        audioCtx.destination
    );
}

function stopAudio() {

    if (!audioCtx) return;

    whiteProcessor.disconnect();
    brownProcessor.disconnect();

    whiteGain.disconnect();
    brownGain.disconnect();

    audioCtx.close();

    audioCtx = null;
}