'use strict';
window.StudioSound = (() => {
  const file = document.getElementById('sound'),
    player = document.getElementById('listen');
  let url;
  file.onchange = () => {
    player.pause();
    if (url) URL.revokeObjectURL(url);
    player.hidden = !file.files.length;
    if (!player.hidden) player.src = url = URL.createObjectURL(file.files[0]);
    else player.removeAttribute('src');
  };
  document.getElementById('clearAudio').onclick = () => {
    file.value = '';
    file.onchange();
  };
  async function encode(seconds) {
    if (!file.files.length) return null;
    player.pause();
    if (location.hostname !== '127.0.0.1') throw Error('Buka Astra.bat untuk ekspor audio.');
    const source = file.files[0];
    if (source.size > 128 * 1024 * 1024) throw Error('Pilih audio maksimal 128 MB.');
    const samples = seconds * 48000;
    const context = new OfflineAudioContext(2, samples, 48000);
    const track = context.createBufferSource();
    track.buffer = await context.decodeAudioData(await source.arrayBuffer());
    track.connect(context.destination);
    track.start();
    const audio = await context.startRendering();
    const pcm = new Int16Array(samples * 2);
    for (let ch = 0; ch < 2; ch++) {
      const data = audio.getChannelData(ch);
      for (let i = 0; i < samples; i++)
        pcm[2 * i + ch] = Math.round(32767 * Math.max(-1, Math.min(1, data[i])));
    }
    const response = await fetch('/audio', {
      method: 'POST',
      redirect: 'error',
      headers: { 'Content-Type': 'application/octet-stream' },
      body: pcm,
    });
    if (!response.ok) throw Error('Audio gagal diproses. Pastikan FFmpeg tersedia atau lepas audio.');
    return new Uint8Array(await response.arrayBuffer());
  }
  function add(mux, bytes, seconds) {
    // Fixed AAC-LC stereo 48 kHz. Skip the encoder priming packet.
    let offset = 0,
      frame = -1;
    while (offset < bytes.length && frame * 1024 < seconds * 48000) {
      const len = ((bytes[offset + 3] & 3) << 11) | (bytes[offset + 4] << 3) | (bytes[offset + 5] >> 5);
      if (bytes[offset] !== 255 || len <= 7 || offset + len > bytes.length) throw Error('Paket AAC rusak.');
      if (frame >= 0) {
        const stamp = Math.round((frame * 1024e6) / 48000);
        const stop = Math.min(seconds * 1e6, Math.round(((frame + 1) * 1024e6) / 48000));
        mux.addAudioChunkRaw(
          bytes.subarray(offset + 7, offset + len),
          'key',
          stamp,
          stop - stamp,
          frame === 0
            ? {
                decoderConfig: {
                  codec: 'mp4a.40.2',
                  sampleRate: 48000,
                  numberOfChannels: 2,
                  description: new Uint8Array([0x11, 0x90]),
                },
              }
            : undefined,
        );
      }
      offset += len;
      frame++;
    }
    if (frame * 1024 < seconds * 48000) throw Error('Durasi audio tidak lengkap.');
  }
  return { encode, add };
})();
