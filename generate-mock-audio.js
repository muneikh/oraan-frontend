#!/usr/bin/env node

/**
 * Generates minimal valid WAV files for mock audio data
 * Creates 5-second silent WAV files to prevent 404 errors
 */

const fs = require('fs');
const path = require('path');

function generateWavFile(filename, durationSeconds = 5) {
  const sampleRate = 44100; // Standard CD quality
  const numChannels = 1; // Mono
  const bitsPerSample = 16;
  const numSamples = sampleRate * durationSeconds;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = numSamples * numChannels * (bitsPerSample / 8);

  // WAV file header (44 bytes)
  const header = Buffer.alloc(44);

  // RIFF chunk descriptor
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + dataSize, 4); // File size - 8
  header.write('WAVE', 8);

  // Format chunk
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); // Subchunk1Size (16 for PCM)
  header.writeUInt16LE(1, 20); // AudioFormat (1 for PCM)
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);

  // Data chunk
  header.write('data', 36);
  header.writeUInt32LE(dataSize, 40);

  // Create silent audio data (all zeros)
  const audioData = Buffer.alloc(dataSize);

  // Combine header and data
  const wavFile = Buffer.concat([header, audioData]);

  // Write to file
  const outputPath = path.join(__dirname, 'public', 'mock-audio', filename);
  fs.writeFileSync(outputPath, wavFile);
  console.log(`Created: ${filename} (${durationSeconds}s, ${(wavFile.length / 1024).toFixed(2)} KB)`);
}

// Create mock-audio directory if it doesn't exist
const mockAudioDir = path.join(__dirname, 'public', 'mock-audio');
if (!fs.existsSync(mockAudioDir)) {
  fs.mkdirSync(mockAudioDir, { recursive: true });
}

// Generate WAV files for each event
// Using different durations to match the mock data approximately
console.log('Generating mock audio files...\n');
generateWavFile('event-1.wav', 146); // 2:26 = 146 seconds
generateWavFile('event-2.wav', 105); // 1:45 = 105 seconds
generateWavFile('event-3.wav', 58);  // 0:58 = 58 seconds
generateWavFile('event-4.wav', 192); // 3:12 = 192 seconds

console.log('\nMock audio files generated successfully!');
console.log('Files are located in: public/mock-audio/');
