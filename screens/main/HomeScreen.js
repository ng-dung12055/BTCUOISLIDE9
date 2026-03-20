import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import CategoryCard from "../../components/CategoryCard";
import FoodCard from "../../components/FoodCard";
import HorizontalSectionList from "../../components/HorizontalSectionList";
import SectionHeader from "../../components/SectionHeader";
import {
  filterItems,
  popularItems,
  saleOffItems,
  topCategories,
} from "../../data/mockData";

export default function HomeScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);

  const filteredPopularItems = filterItems(
    popularItems,
    searchQuery,
    selectedCategory
  );
  const filteredSaleOffItems = filterItems(
    saleOffItems,
    searchQuery,
    selectedCategory
  );

  const toggleCategory = (category) => {
    setSelectedCategory((currentValue) =>
      currentValue === category.id ? null : category.id
    );
  };

  const openFoodDetail = (item) => {
    navigation.navigate("FoodDetail", { item });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.searchBar}>
          <Ionicons color="#9ca3af" name="location-outline" size={20} />
          <TextInput
            onChangeText={setSearchQuery}
            placeholder="Search for meals or area"
            placeholderTextColor="#9ca3af"
            style={styles.searchInput}
            value={searchQuery}
          />
          <Ionicons color="#111827" name="search-outline" size={20} />
        </View>

        <View style={styles.section}>
          <SectionHeader
            actionLabel={selectedCategory ? "Clear" : "Filter"}
            onPress={() => {
              if (selectedCategory) {
                setSelectedCategory(null);
                return;
              }

              Alert.alert(
                "Category filter",
                "Tap on a category card to filter the meals below."
              );
            }}
            title="Top Categories"
          />

          <HorizontalSectionList
            data={topCategories}
            emptyMessage="No categories available."
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <CategoryCard
                active={item.id === selectedCategory}
                item={item}
                onPress={toggleCategory}
              />
            )}
          />
        </View>

        <View style={styles.section}>
          <SectionHeader
            actionLabel="View all"
            onPress={() =>
              Alert.alert(
                "Popular Items",
                `Showing ${filteredPopularItems.length} popular result(s).`
              )
            }
            title="Popular Items"
          />

          <HorizontalSectionList
            data={filteredPopularItems}
            emptyMessage="No popular items matched this search."
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <FoodCard item={item} onPress={openFoodDetail} />
            )}
          />
        </View>

        <View style={styles.section}>
          <SectionHeader
            actionLabel="View all"
            onPress={() =>
              Alert.alert(
                "Sale-off Items",
                `Showing ${filteredSaleOffItems.length} discounted item(s).`
              )
            }
            title="Sale-off Items"
          />

          <HorizontalSectionList
            data={filteredSaleOffItems}
            emptyMessage="No sale items matched this search."
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <FoodCard item={item} onPress={openFoodDetail} showDiscount />
            )}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 28,
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  safeArea: {
    backgroundColor: "#f7f4ee",
    flex: 1,
  },
  searchBar: {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderColor: "#ebe3d7",
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: "row",
    marginBottom: 30,
    minHeight: 56,
    paddingHorizontal: 16,
  },
  searchInput: {
    color: "#111827",
    flex: 1,
    fontSize: 16,
    marginHorizontal: 12,
  },
  section: {
    marginBottom: 32,
  },
});
