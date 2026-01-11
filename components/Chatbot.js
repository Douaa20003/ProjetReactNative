import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../styles/theme';

// Réponses prédéfinies du chatbot
const chatbotResponses = {
  greeting: [
    'Bonjour! Comment puis-je vous aider avec votre voyage?',
    'Salut! Je suis là pour vous aider avec vos questions de voyage.',
    'Bonjour! Que souhaitez-vous savoir?',
  ],
  flight: [
    'Pour réserver un vol, allez dans l\'onglet "Vols" et remplissez le formulaire avec votre ville de départ, destination et date.',
    'Je peux vous aider à réserver un vol. Remplissez simplement le formulaire dans l\'onglet Vols.',
    'Pour les réservations de vol, utilisez le formulaire dans la section Vols de l\'application.',
  ],
  tourist: [
    'Dans l\'onglet "Tourisme", vous trouverez de nombreux lieux touristiques avec leurs descriptions et informations.',
    'Explorez l\'onglet Tourisme pour découvrir des destinations incroyables et ajoutez vos favoris!',
    'Je recommande de consulter la section Tourisme pour trouver des lieux intéressants à visiter.',
  ],
  help: [
    'Je peux vous aider avec les réservations de vol, les informations touristiques, et répondre à vos questions générales sur le voyage.',
    'Mon rôle est de vous assister dans vos réservations et de vous fournir des informations sur les destinations touristiques.',
    'Je suis votre assistant de voyage! Posez-moi des questions sur les vols ou les destinations.',
  ],
  default: [
    'Je ne suis pas sûr de comprendre. Pouvez-vous reformuler votre question?',
    'Désolé, je n\'ai pas compris. Essayez de me poser une question sur les vols ou le tourisme.',
    'Je peux vous aider avec les réservations de vol ou les informations touristiques. Que souhaitez-vous savoir?',
  ],
};

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Bonjour! Je suis votre assistant de voyage. Comment puis-je vous aider?',
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const scrollViewRef = useRef();

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const getBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('bonjour') || lowerMessage.includes('salut') || lowerMessage.includes('hello')) {
      return chatbotResponses.greeting[
        Math.floor(Math.random() * chatbotResponses.greeting.length)
      ];
    }

    if (
      lowerMessage.includes('vol') ||
      lowerMessage.includes('réserver') ||
      lowerMessage.includes('réservation') ||
      lowerMessage.includes('avion')
    ) {
      return chatbotResponses.flight[
        Math.floor(Math.random() * chatbotResponses.flight.length)
      ];
    }

    if (
      lowerMessage.includes('tourisme') ||
      lowerMessage.includes('touristique') ||
      lowerMessage.includes('lieu') ||
      lowerMessage.includes('destination') ||
      lowerMessage.includes('visiter')
    ) {
      return chatbotResponses.tourist[
        Math.floor(Math.random() * chatbotResponses.tourist.length)
      ];
    }

    if (
      lowerMessage.includes('aide') ||
      lowerMessage.includes('help') ||
      lowerMessage.includes('que peux-tu') ||
      lowerMessage.includes('comment')
    ) {
      return chatbotResponses.help[
        Math.floor(Math.random() * chatbotResponses.help.length)
      ];
    }

    return chatbotResponses.default[
      Math.floor(Math.random() * chatbotResponses.default.length)
    ];
  };

  const handleSend = () => {
    if (inputText.trim() === '') return;

    const userMessage = {
      id: Date.now(),
      text: inputText,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');

    // Simuler une réponse du bot après un court délai
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: getBotResponse(inputText),
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 500);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
      >
        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageContainer,
              message.isBot ? styles.botMessage : styles.userMessage,
            ]}
          >
            {message.isBot && (
              <View style={styles.botAvatar}>
                <Ionicons name="chatbubble-ellipses" size={20} color={colors.white} />
              </View>
            )}
            <View
              style={[
                styles.messageBubble,
                message.isBot ? styles.botBubble : styles.userBubble,
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  message.isBot ? styles.botText : styles.userText,
                ]}
              >
                {message.text}
              </Text>
            </View>
            {!message.isBot && (
              <View style={styles.userAvatar}>
                <Ionicons name="person" size={20} color={colors.white} />
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Tapez votre message..."
          value={inputText}
          onChangeText={setInputText}
          placeholderTextColor={colors.textLight}
          multiline
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSend}
          disabled={inputText.trim() === ''}
        >
          <Ionicons
            name="send"
            size={20}
            color={inputText.trim() === '' ? colors.textLight : colors.white}
          />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: spacing.md,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    alignItems: 'flex-end',
  },
  botMessage: {
    justifyContent: 'flex-start',
  },
  userMessage: {
    justifyContent: 'flex-end',
  },
  botAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.sm,
  },
  messageBubble: {
    maxWidth: '75%',
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  botBubble: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 4,
  },
  userBubble: {
    backgroundColor: colors.primary,
    borderTopRightRadius: 4,
  },
  messageText: {
    ...typography.body,
  },
  botText: {
    color: colors.text,
  },
  userText: {
    color: colors.white,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: spacing.md,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    ...typography.body,
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    maxHeight: 100,
    marginRight: spacing.sm,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

