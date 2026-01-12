import React from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

const DictaPhone = () => {
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  

  if (!browserSupportsSpeechRecognition) {
    return <span>Browser doesn't support speech recognition.</span>;
  }

  return (
    <div className=' flex justify-center items-center flex-col h-screen'>
      <p className=' flex justify-center mb-2'>Microphone   {listening ? <span className=' text-green-600 ml-1'>on</span> : <span className=' text-red-600 ml-1'>Off</span>}</p>
      <div className=' flex gap-3'>
        <button onClick={SpeechRecognition.startListeningm} className=' px-3 py-2 text-xs font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800'>Start</button>
        <button onClick={SpeechRecognition.stopListening} className=' px-3 py-2 text-xs font-medium text-center text-white bg-red-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800'>Stop</button>
        <button onClick={resetTranscript} className=' px-3 py-2 text-xs font-medium text-center text-white bg-green-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800'>Reset</button>
      </div>
      <p className=' font-semibold mt-2 bg-slate-100 p-2 rounded-md flex justify-center'>{transcript}</p>
    </div>
  );
};
export default DictaPhone;