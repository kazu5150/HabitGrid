import React, { useState } from 'react';
import { StyleSheet, Alert, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
// import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { useRouter } from 'expo-router';
import { useHabitContext } from '@/src/contexts';

export default function AddHabitScreen() {
  const [habitName, setHabitName] = useState('');
  const [loading, setLoading] = useState(false);
  const colorScheme = 'dark';
  const router = useRouter();
  const { addHabit } = useHabitContext();

  const handleAddHabit = async () => {
    if (!habitName.trim()) {
      Alert.alert('エラー', '習慣名を入力してください');
      return;
    }

    try {
      setLoading(true);
      await addHabit(habitName);
      
      Alert.alert('成功', '習慣を追加しました', [
        { text: 'OK', onPress: () => {
          setHabitName('');
          router.push('/');
        }}
      ]);
    } catch (error) {
      Alert.alert('エラー', error instanceof Error ? error.message : '習慣の追加に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ThemedView style={[styles.content, { backgroundColor: Colors[colorScheme ?? 'dark'].surface }]}>
          <ThemedView style={styles.headerSection}>
            <ThemedText type="title" style={[styles.title, { color: Colors[colorScheme ?? 'dark'].text }]}>
              新しい習慣を追加
            </ThemedText>
            <ThemedText style={[styles.subtitle, { color: Colors[colorScheme ?? 'dark'].icon }]}>
              毎日続けたい習慣を設定しましょう
            </ThemedText>
          </ThemedView>
          
          <ThemedView style={styles.inputSection}>
            <ThemedText style={[styles.label, { color: Colors[colorScheme ?? 'dark'].text }]}>
              習慣名
            </ThemedText>
            
            <ThemedView style={[styles.inputContainer, { borderColor: habitName.trim() ? Colors[colorScheme ?? 'dark'].tint : Colors[colorScheme ?? 'dark'].border }]}>
              <TextInput
                style={[
                  styles.input,
                  {
                    color: Colors[colorScheme ?? 'dark'].text,
                    backgroundColor: Colors[colorScheme ?? 'dark'].card,
                  }
                ]}
                value={habitName}
                onChangeText={setHabitName}
                placeholder="例: 毎日読書する"
                placeholderTextColor={Colors[colorScheme ?? 'dark'].icon}
                maxLength={50}
                autoFocus
              />
            </ThemedView>
            
            <ThemedText style={[styles.helperText, { color: Colors[colorScheme ?? 'dark'].icon }]}>
              {habitName.length}/50文字
            </ThemedText>
          </ThemedView>
          
          <TouchableOpacity
            style={[
              styles.button,
              {
                backgroundColor: Colors[colorScheme ?? 'dark'].tint,
                opacity: loading || !habitName.trim() ? 0.5 : 1
              }
            ]}
            onPress={handleAddHabit}
            disabled={loading || !habitName.trim()}
          >
            <ThemedText style={[styles.buttonText, { color: 'white' }]}>
              {loading ? '追加中...' : '習慣を追加'}
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  inputSection: {
    marginBottom: 32,
  },
  label: {
    fontSize: 17,
    marginBottom: 12,
    fontWeight: '700',
  },
  inputContainer: {
    borderWidth: 2,
    borderRadius: 16,
    overflow: 'hidden',
  },
  input: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    fontSize: 17,
    fontWeight: '500',
  },
  helperText: {
    fontSize: 12,
    marginTop: 8,
    textAlign: 'right',
    fontWeight: '500',
  },
  button: {
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
});