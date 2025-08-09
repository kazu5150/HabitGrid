import React from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
// import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { useHabitContext, useRecordContext } from '@/src/contexts';

export default function HomeScreen() {
  const colorScheme = 'dark';
  const router = useRouter();
  const { habits, loading: habitsLoading, deleteHabit } = useHabitContext();
  const { getTodayRecord, toggleRecord, loading: recordsLoading } = useRecordContext();

  const handleToggleHabit = async (habitId: string) => {
    try {
      await toggleRecord(habitId);
    } catch {
      Alert.alert('エラー', '記録の更新に失敗しました');
    }
  };

  const handleDeleteHabit = (habitId: string, habitName: string) => {
    Alert.alert(
      '習慣を削除',
      `「${habitName}」を削除しますか？`,
      [
        { text: 'キャンセル', style: 'cancel' },
        { 
          text: '削除', 
          style: 'destructive', 
          onPress: async () => {
            try {
              await deleteHabit(habitId);
            } catch {
              Alert.alert('エラー', '習慣の削除に失敗しました');
            }
          }
        }
      ]
    );
  };

  const todayString = new Date().toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  });

  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ThemedView style={[styles.header, { backgroundColor: Colors[colorScheme ?? 'dark'].surface }]}>
          <ThemedView style={styles.headerContent}>
            <ThemedText type="title" style={[styles.appTitle, { color: Colors[colorScheme ?? 'dark'].tint }]}>
              HabitGrid
            </ThemedText>
            <ThemedText style={[styles.dateText, { color: Colors[colorScheme ?? 'dark'].icon }]}>
              {todayString}
            </ThemedText>
          </ThemedView>
          <ThemedView style={styles.headerStats}>
            <ThemedView style={[styles.statBadge, { backgroundColor: Colors[colorScheme ?? 'dark'].accent + '20' }]}>
              <ThemedText style={[styles.statNumber, { color: Colors[colorScheme ?? 'dark'].accent }]}>
                {habits.filter(h => getTodayRecord(h.id)?.completed).length}
              </ThemedText>
              <ThemedText style={[styles.statLabel, { color: Colors[colorScheme ?? 'dark'].icon }]}>
                完了
              </ThemedText>
            </ThemedView>
            <ThemedView style={[styles.statBadge, { backgroundColor: Colors[colorScheme ?? 'dark'].secondary + '20' }]}>
              <ThemedText style={[styles.statNumber, { color: Colors[colorScheme ?? 'dark'].secondary }]}>
                {habits.length}
              </ThemedText>
              <ThemedText style={[styles.statLabel, { color: Colors[colorScheme ?? 'dark'].icon }]}>
                習慣
              </ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>

        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            今日の習慣
          </ThemedText>
          
          {habitsLoading ? (
            <ThemedView style={styles.loadingState}>
              <ThemedText>読み込み中...</ThemedText>
            </ThemedView>
          ) : habits.length === 0 ? (
            <ThemedView style={styles.emptyState}>
              <IconSymbol 
                name="plus.circle" 
                size={48} 
                color={Colors[colorScheme ?? 'light'].icon} 
              />
              <ThemedText style={styles.emptyText}>
                まだ習慣が登録されていません
              </ThemedText>
              <ThemedText style={styles.emptySubtext}>
                「習慣追加」タブから新しい習慣を追加しましょう
              </ThemedText>
            </ThemedView>
          ) : (
            habits.map((habit) => {
              const todayRecord = getTodayRecord(habit.id);
              return (
              <TouchableOpacity
                key={habit.id}
                style={[
                  styles.habitItem,
                  {
                    backgroundColor: Colors[colorScheme].card,
                    borderColor: Colors[colorScheme].border,
                    shadowColor: '#000000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.3,
                    shadowRadius: 4,
                    elevation: 6,
                  }
                ]}
                onLongPress={() => handleDeleteHabit(habit.id, habit.name)}
              >
                <ThemedView style={styles.habitContent}>
                  <ThemedText style={[styles.habitName, { color: Colors[colorScheme].text }]}>
                    {habit.name}
                  </ThemedText>
                  <TouchableOpacity
                    style={[
                      styles.checkButton,
                      {
                        backgroundColor: todayRecord?.completed 
                          ? Colors[colorScheme].success
                          : 'transparent',
                        borderColor: todayRecord?.completed
                          ? Colors[colorScheme].success
                          : Colors[colorScheme].border,
                      }
                    ]}
                    onPress={() => handleToggleHabit(habit.id)}
                    disabled={recordsLoading}
                  >
                    {todayRecord?.completed && (
                      <IconSymbol
                        name="checkmark"
                        size={16}
                        color="white"
                      />
                    )}
                  </TouchableOpacity>
                </ThemedView>
                
                <TouchableOpacity
                  onPress={() => router.push(`/grid/${habit.id}`)}
                  style={styles.viewGridButton}
                >
                  <ThemedText style={[styles.viewGridText, { color: Colors[colorScheme].tint }]}>
                    グリッドを見る
                  </ThemedText>
                  <IconSymbol
                    name="chevron.right"
                    size={16}
                    color={Colors[colorScheme].tint}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
              );
            })
          )}
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    alignItems: 'center',
    marginBottom: 20,
  },
  appTitle: {
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  dateText: {
    fontSize: 14,
    marginTop: 8,
    fontWeight: '500',
  },
  headerStats: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  statBadge: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: 'center',
    minWidth: 80,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
  },
  section: {
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  sectionTitle: {
    marginBottom: 20,
    fontWeight: '700',
  },
  loadingState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 24,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 24,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 8,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.7,
    lineHeight: 20,
  },
  habitItem: {
    borderWidth: 1.5,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  habitContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  habitName: {
    fontSize: 17,
    flex: 1,
    marginRight: 16,
    fontWeight: '600',
  },
  checkButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  viewGridButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(128, 128, 128, 0.1)',
  },
  viewGridText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
