import { Text } from '@react-navigation/elements';
import { StaticScreenProps } from '@react-navigation/native';
import { StyleSheet, View, FlatList, TouchableOpacity } from 'react-native';
import { useState, useMemo } from 'react';

type Props = StaticScreenProps<{
  user: string;
}>;

// Interface for our random item data
interface RandomItem {
  id: string;
  name: string;
  value: number;
  category: string;
  status: 'active' | 'inactive' | 'pending';
  timestamp: Date;
}

export function Profile({ route }: Props) {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  // Generate 100 random items using useMemo to avoid regeneration on every render
  const randomItems = useMemo(() => {
    const categories = ['Technology', 'Sports', 'Food', 'Travel', 'Music', 'Books', 'Movies', 'Science', 'Art', 'Business'];
    const statuses: Array<'active' | 'inactive' | 'pending'> = ['active', 'inactive', 'pending'];
    
    const generateRandomName = () => {
      const adjectives = ['Amazing', 'Brilliant', 'Creative', 'Dynamic', 'Energetic', 'Fantastic', 'Glorious', 'Harmonious', 'Innovative', 'Joyful'];
      const nouns = ['Project', 'Idea', 'Solution', 'Concept', 'Vision', 'Dream', 'Adventure', 'Journey', 'Discovery', 'Achievement'];
      return `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${nouns[Math.floor(Math.random() * nouns.length)]}`;
    };

    return Array.from({ length: 100 }, (_, index) => ({
      id: `item-${index + 1}`,
      name: generateRandomName(),
      value: Math.floor(Math.random() * 1000) + 1,
      category: categories[Math.floor(Math.random() * categories.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random date within last 30 days
    }));
  }, []);

  const renderItem = ({ item }: { item: RandomItem }) => {
    const getStatusStyle = (status: string) => {
      switch (status) {
        case 'active': return styles.statusActive;
        case 'inactive': return styles.statusInactive;
        case 'pending': return styles.statusPending;
        default: return styles.statusActive;
      }
    };

    return (
      <TouchableOpacity
        style={[
          styles.itemContainer,
          selectedItem === item.id && styles.selectedItem
        ]}
        onPress={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
      >
        <View style={styles.itemHeader}>
          <Text style={styles.itemName}>{item.name}</Text>
          <View style={[styles.statusBadge, getStatusStyle(item.status)]}>
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
        </View>
        
        <View style={styles.itemDetails}>
          <Text style={styles.itemValue}>Value: {item.value}</Text>
          <Text style={styles.itemCategory}>Category: {item.category}</Text>
          <Text style={styles.itemTimestamp}>
            {item.timestamp.toLocaleDateString()}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const getItemLayout = (data: ArrayLike<RandomItem> | null | undefined, index: number) => ({
    length: 120, // Fixed height for each item
    offset: 120 * index,
    index,
  });

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{route.params.user}'s Random Items</Text>
      <Text style={styles.subheader}>Tap items to select them</Text>
      
      <FlatList
        data={randomItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        getItemLayout={getItemLayout}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={10}
        removeClippedSubviews={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 5,
    color: '#333',
  },
  subheader: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  itemContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  selectedItem: {
    backgroundColor: '#e3f2fd',
    borderWidth: 2,
    borderColor: '#2196f3',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    marginRight: 12,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    minWidth: 60,
    alignItems: 'center',
  },
  statusActive: {
    backgroundColor: '#e8f5e8',
  },
  statusInactive: {
    backgroundColor: '#ffebee',
  },
  statusPending: {
    backgroundColor: '#fff3e0',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  itemDetails: {
    gap: 4,
  },
  itemValue: {
    fontSize: 16,
    color: '#666',
  },
  itemCategory: {
    fontSize: 14,
    color: '#888',
  },
  itemTimestamp: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
});
