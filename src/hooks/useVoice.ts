export function useVoice(setText: (t: string) => void) {
  const recognition = new (window as any).webkitSpeechRecognition();
  recognition.lang = "en-US";

  recognition.onresult = (event: any) => {
    setText(event.results[0][0].transcript);
  };

  return () => recognition.start();
}
