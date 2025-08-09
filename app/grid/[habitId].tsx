import React from 'react';
import { StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
// import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors, GrassColors } from '@/constants/Colors';
import { useHabitContext, useRecordContext } from '@/src/contexts';

export default function HabitGridScreen() {
  const { habitId } = useLocalSearchParams<{ habitId: string }>();
  const colorScheme = 'dark';
  const router = useRouter();
  const { habits } = useHabitContext();
  const { getRecordsByHabit, getHabitStats } = useRecordContext();

  const habit = habits.find(h => h.id === habitId);
  const records = getRecordsByHabit(habitId || '');
  const stats = getHabitStats(habitId || '');

  if (!habit) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>習慣が見つかりません</ThemedText>
      </ThemedView>
    );
  }

  // Generate grid data based on actual records
  const generateGridData = () => {
    const today = new Date();
    const data = [];
    const recordMap = new Map();
    
    // Create a map of date strings to records for quick lookup
    records.forEach(record => {
      recordMap.set(record.date, record);
    });
    
    for (let i = 364; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateString = date.toISOString().split('T')[0];
      
      const record = recordMap.get(dateString);
      const completed = record?.completed || false;
      const intensity = completed ? 4 : 0; // Simple binary completion
      
      data.push({
        date: dateString,
        completed,
        intensity
      });
    }
    
    return data;
  };

  const gridData = generateGridData();

  const getIntensityColor = (intensity: number) => {
    switch (intensity) {
      case 0: return GrassColors.none;
      case 1: return GrassColors.level1;
      case 2: return GrassColors.level2;
      case 3: return GrassColors.level3;
      case 4: return GrassColors.level4;
      default: return GrassColors.none;
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={[styles.header, { backgroundColor: Colors[colorScheme ?? 'dark'].surface }]}>
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: Colors[colorScheme ?? 'dark'].card }]}
          onPress={() => router.back()}
        >
          <IconSymbol
            name="chevron.left"
            size={20}
            color={Colors[colorScheme ?? 'dark'].text}
          />
        </TouchableOpacity>
        <ThemedText style={[styles.headerTitle, { color: Colors[colorScheme ?? 'dark'].text }]}>
          習慣グリッド
        </ThemedText>
        <ThemedView style={styles.headerSpacer} />
      </ThemedView>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.content}>
          <ThemedView style={[styles.habitHeader, { backgroundColor: Colors[colorScheme ?? 'dark'].card }]}>
            <ThemedText type="title" style={[styles.habitTitle, { color: Colors[colorScheme ?? 'dark'].text }]}>
              {habit.name}
            </ThemedText>
          </ThemedView>

          <ThemedView style={[styles.statsContainer, { backgroundColor: Colors[colorScheme ?? 'dark'].surface }]}>
            <ThemedView style={[styles.statItem, { backgroundColor: Colors[colorScheme ?? 'dark'].accent + '20' }]}>
              <ThemedText style={[styles.statNumber, { color: Colors[colorScheme ?? 'dark'].accent }]}>
                {stats.currentStreak}
              </ThemedText>
              <ThemedText style={[styles.statLabel, { color: Colors[colorScheme ?? 'dark'].icon }]}>
                現在のストリーク
              </ThemedText>
            </ThemedView>
            <ThemedView style={[styles.statItem, { backgroundColor: Colors[colorScheme ?? 'dark'].secondary + '20' }]}>
              <ThemedText style={[styles.statNumber, { color: Colors[colorScheme ?? 'dark'].secondary }]}>
                {stats.longestStreak}
              </ThemedText>
              <ThemedText style={[styles.statLabel, { color: Colors[colorScheme ?? 'dark'].icon }]}>
                最長ストリーク
              </ThemedText>
            </ThemedView>
            <ThemedView style={[styles.statItem, { backgroundColor: Colors[colorScheme ?? 'dark'].tint + '20' }]}>
              <ThemedText style={[styles.statNumber, { color: Colors[colorScheme ?? 'dark'].tint }]}>
                {stats.totalCompleted}
              </ThemedText>
              <ThemedText style={[styles.statLabel, { color: Colors[colorScheme ?? 'dark'].icon }]}>
                総完了日数
              </ThemedText>
            </ThemedView>
          </ThemedView>

          <ThemedView style={[styles.gridSection, { backgroundColor: Colors[colorScheme ?? 'dark'].card }]}>
            <ThemedText type="subtitle" style={[styles.gridTitle, { color: Colors[colorScheme ?? 'dark'].text }]}>
              年間アクティビティ
            </ThemedText>

            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.gridScrollView}
            >
              <ThemedView style={styles.gridContainer}>
                <ThemedView style={styles.grid}>
                  {Array.from({ length: 7 }).map((_, weekday) => (
                    <ThemedView key={weekday} style={styles.column}>
                      {gridData
                        .filter((_, index) => index % 7 === weekday)
                        .map((day, dayIndex) => (
                          <TouchableOpacity
                            key={`${weekday}-${dayIndex}`}
                            style={[
                              styles.gridCell,
                              { backgroundColor: getIntensityColor(day.intensity) }
                            ]}
                            onPress={() => {
                              console.log('日付:', day.date, '完了:', day.completed);
                            }}
                          />
                        ))}
                    </ThemedView>
                  ))}
                </ThemedView>
              </ThemedView>
            </ScrollView>
          </ThemedView>

          <ThemedView style={styles.legend}>
            <ThemedText style={[styles.legendText, { color: Colors[colorScheme ?? 'dark'].icon }]}>
              少ない
            </ThemedText>
            <ThemedView style={styles.legendColors}>
              {[0, 1, 2, 3, 4].map((intensity) => (
                <ThemedView
                  key={intensity}
                  style={[
                    styles.legendCell,
                    { backgroundColor: getIntensityColor(intensity) }
                  ]}
                />
              ))}
            </ThemedView>
            <ThemedText style={[styles.legendText, { color: Colors[colorScheme ?? 'dark'].icon }]}>
              多い
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 20,
  },
  habitHeader: {
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  habitTitle: {
    textAlign: 'center',
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 24,
    borderRadius: 16,
    gap: 12,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: '600',
  },
  gridSection: {
    padding: 24,
    borderRadius: 16,
  },
  gridTitle: {
    marginBottom: 20,
    fontWeight: '700',
  },
  gridScrollView: {
    marginBottom: 20,
  },
  gridContainer: {
    paddingRight: 20,
  },
  grid: {
    flexDirection: 'row',
  },
  column: {
    marginRight: 3,
  },
  gridCell: {
    width: 14,
    height: 14,
    borderRadius: 3,
    marginBottom: 3,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  legendText: {
    fontSize: 12,
    fontWeight: '600',
  },
  legendColors: {
    flexDirection: 'row',
    marginHorizontal: 12,
  },
  legendCell: {
    width: 14,
    height: 14,
    borderRadius: 3,
    marginHorizontal: 2,
  },
});