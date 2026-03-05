import {
  Button,
  Image,
  View,
  Alert,
  Linking,
  StyleSheet,
  Text,
} from "react-native";
import {
  launchCameraAsync,
  ImagePickerResult,
  useCameraPermissions,
  PermissionStatus,
} from "expo-image-picker";
import { useState } from "react";
import { Colors } from "../../constants/Colors";

export function ImagePicker() {
  const [image, setImage] = useState<ImagePickerResult | null>(null);
  const [cameraPermissionInformation, requestPermission] =
    useCameraPermissions();

  async function verifyPermissions() {
    if (cameraPermissionInformation?.status === PermissionStatus.UNDETERMINED) {
      const permissionResponse = await requestPermission();
      return permissionResponse.granted;
    }
    if (cameraPermissionInformation?.status === PermissionStatus.DENIED) {
      Alert.alert(
        "权限不足",
        "您需要授予相机权限才能使用此功能，请前往系统设置中开启。",
        [
          { text: "取消", style: "cancel" },
          {
            text: "去设置",
            onPress: () => Linking.openSettings(),
          },
        ],
      );
      return false;
    }
    return true;
  }

  async function takeImageHandler() {
    const hasPermissions = await verifyPermissions();

    if (!hasPermissions) {
      return;
    }

    // ⚠️注意，我们在ios模拟器上无法使用launchCameraAsync函数，因为模拟器没有相机功能。你需要在真实设备上测试这个功能，或者使用expo提供的模拟相机功能来进行测试。会报错： ERROR  [Error: Uncaught (in promise, id: 0) Error: Camera not available on simulator]
    // 这个函数会打开设备的相机应用，允许用户拍照，并返回一个包含照片信息的对象。你可以在这里处理返回的照片信息，例如保存照片的URI或者显示照片预览。
    // 它在用户拍照完成之前不会返回，因此你可以在这个函数中等待用户完成拍照操作。
    const image = await launchCameraAsync({
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.5,
    });
    setImage(image);
    console.log("image:", image);
  }

  let imagePreview = (
    <View style={styles.preview}>
      <Text style={styles.text}>没有图片被选中。</Text>
    </View>
  );

  const ImageViewer = ({ image }: { image: ImagePickerResult }) => {
    return (
      <View style={styles.preview}>
        <Image
          source={{ uri: image.assets ? image.assets[0].uri : undefined }}
          style={styles.image}
        />
      </View>
    );
  };

  return (
    <View>
      <View style={styles.imagePreview}>
        {image ? <ImageViewer image={image} /> : imagePreview}
      </View>
      <Button title="Take Image" onPress={takeImageHandler} />
    </View>
  );
}

const styles = StyleSheet.create({
  imagePreview: {
    width: "100%",
    height: 200,
    marginVertical: 8,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  preview: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.primary100,
  },
  text: {
    color: Colors.gray700,
  },
});
