import { Picker } from "@react-native-picker/picker";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { PRODUCTS_API } from "../../config/api";

export default function AddProduct() {
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [harvestDate, setHarvestDate] = useState("");
  const [description, setDescription] = useState("");
  const [disclaimer, setDisclaimer] = useState("");
  const [image, setImage] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  /* PICK IMAGE */

  const pickImage = async () => {
    if (Platform.OS === "web") {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";

      input.onchange = (event: any) => {
        const file = event.target.files[0];

        if (file) {
          const url = URL.createObjectURL(file);

          setImage({
            uri: url,
            name: file.name,
            type: file.type,
            file: file,
          });
        }
      };

      input.click();
    } else {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaType.Images,
        quality: 1,
      });

      if (!result.canceled) {
        setImage(result.assets[0]);
      }
    }
  };

  /* SAVE OR UPDATE PRODUCT */

  const saveProduct = async () => {
    if (
      !name ||
      !category ||
      !price ||
      !quantity ||
      !harvestDate ||
      !description
    ) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    const parts = harvestDate.split("-");

    if (parts.length !== 3) {
      Alert.alert("Error", "Use date format DD-MM-YYYY");
      return;
    }

    const formattedDate = `${parts[2]}-${parts[1]}-${parts[0]}`;

    const formData = new FormData();

    formData.append("name", name);
    formData.append("category", category.toLowerCase());
    formData.append("price_per_kg", price);
    formData.append("quantity_kg", quantity);
    formData.append("harvest_date", formattedDate);
    formData.append("description", description);
    formData.append("disclaimer", disclaimer);

    if (image) {
      if (Platform.OS === "web" && image.file) {
        formData.append("image", image.file, image.name);
      } else {
        formData.append("image", {
          uri: image.uri,
          name: image.fileName || "product.jpg",
          type: image.type || "image/jpeg",
        } as any);
      }
    }

    setLoading(true);

    try {
      const url = editingId
        ? `${PRODUCTS_API}/${editingId}`
        : `${PRODUCTS_API}/`;

      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method: method,
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        Alert.alert("Error", data.detail || "Failed");
        setLoading(false);
        return;
      }

      Alert.alert("Success", editingId ? "Product Updated" : "Product Added");

      resetForm();
    } catch {
      Alert.alert("Error", "Backend not reachable");
    }

    setLoading(false);
  };

  /* DELETE PRODUCT */

  const deleteProduct = async () => {
    if (!editingId) return;

    Alert.alert("Delete Product", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Delete",
        onPress: async () => {
          try {
            await fetch(`${PRODUCTS_API}/${editingId}`, {
              method: "DELETE",
            });

            Alert.alert("Deleted", "Product removed");

            resetForm();
          } catch {
            Alert.alert("Error", "Delete failed");
          }
        },
      },
    ]);
  };

  /* RESET FORM */

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setCategory("");
    setPrice("");
    setQuantity("");
    setHarvestDate("");
    setDescription("");
    setDisclaimer("");
    setImage(null);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>
          {editingId ? "Edit Product" : "Add Product (Admin)"}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Product Name"
          value={name}
          onChangeText={setName}
        />

        <Picker
          selectedValue={category}
          onValueChange={(itemValue) => setCategory(itemValue)}
          style={styles.input}
        >
          <Picker.Item label="Select Category" value="" />
          <Picker.Item label="Fruit" value="fruit" />
          <Picker.Item label="Vegetable" value="vegetable" />
        </Picker>

        <TextInput
          style={styles.input}
          placeholder="Price per KG"
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        <TextInput
          style={styles.input}
          placeholder="Quantity (KG)"
          keyboardType="numeric"
          value={quantity}
          onChangeText={setQuantity}
        />

        <TextInput
          style={styles.input}
          placeholder="Harvest Date (DD-MM-YYYY)"
          value={harvestDate}
          onChangeText={setHarvestDate}
        />

        <TextInput
          style={[styles.input, { height: 110 }]}
          placeholder="Product Description"
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <TextInput
          style={[styles.input, { height: 80 }]}
          placeholder="Disclaimer (Optional)"
          value={disclaimer}
          onChangeText={setDisclaimer}
          multiline
        />

        <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
          <Text style={styles.buttonText}>
            {image ? "Change Image" : "Pick Image"}
          </Text>
        </TouchableOpacity>

        {image && <Image source={{ uri: image.uri }} style={styles.preview} />}

        <TouchableOpacity style={styles.button} onPress={saveProduct}>
          {loading ? (
            <ActivityIndicator color="#CCE5Ff" />
          ) : (
            <Text style={styles.buttonText}>
              {editingId ? "Update Product" : "Save Product"}
            </Text>
          )}
        </TouchableOpacity>

        {editingId && (
          <TouchableOpacity style={styles.deleteButton} onPress={deleteProduct}>
            <Text style={styles.buttonText}>Delete Product</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#ffff",
    paddingBottom: 50,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginBottom: 15,
    padding: 10,
  },

  button: {
    backgroundColor: "#2e7d32",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },

  deleteButton: {
    backgroundColor: "#d32f2f",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },

  imageButton: {
    backgroundColor: "#0277bd",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
  },

  preview: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
  },
});
