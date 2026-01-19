class FreeAI {
  getInfo() {
    return {
      id: 'TurboAI',
      name: 'TurboAI',
      color1: '#ff6b6b',
      color2: '#c92a2a',
      blocks: [
        {
          opcode: 'askAI',
          blockType: Scratch.BlockType.REPORTER,
          text: 'ask TurboAI [QUESTION]',
          arguments: {
            QUESTION: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: ' '
            }
          }
        }
      ]
    };
  }

  async askAI(args) {
    const userQuestion = args.QUESTION;
    const safeQuestion = encodeURIComponent(userQuestion);
    const aiUrl = `https://text.pollinations.ai/${safeQuestion}?model=openai`;

    try {
      const serverResponse = await fetch(aiUrl);
      
      if (!serverResponse.ok) {
        return `Проблема с подключением: ${serverResponse.status}`;
      }

      const answerText = await serverResponse.text();
      return answerText;

    } catch (error) {
      return "Не удалось получить ответ от ИИ";
    }
  }
}

Scratch.extensions.register(new FreeAI());
