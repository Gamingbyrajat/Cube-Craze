import React from "react";
import { View, StyleSheet, ScrollView, Switch, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";

import { useTheme, themes } from "../theme/ThemeContext";
import CustomText from "../components/atoms/Text";
import Button from "../components/atoms/Button";
import Icon from "../components/atoms/Icon";
import { updateSettings } from "../store/gameSlice";

const { width } = Dimensions.get("window");

const SettingsScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { theme, setTheme, currentTheme, availableThemes } = useTheme();
  const settings = useSelector((state) => state.game.settings);

  const handleBack = () => {
    navigation.goBack();
  };

  const toggleSetting = (key, value) => {
    dispatch(updateSettings({ [key]: value }));
  };

  const handleThemeChange = (themeName) => {
    setTheme(themeName);
    dispatch(updateSettings({ theme: themeName }));
  };

  const handleResetProgress = () => {
    // TODO: Implement reset progress functionality
    console.log("Reset progress");
  };

  const renderThemeOption = (themeName) => {
    const themeData = themes[themeName];
    const isSelected = currentTheme === themeName;

    return (
      <Button
        key={themeName}
        onPress={() => handleThemeChange(themeName)}
        style={[
          styles.themeOption,
          { backgroundColor: themeData.surface },
          isSelected && { borderColor: theme.primary, borderWidth: 3 },
        ]}
      >
        <View style={styles.themePreview}>
          <View
            style={[styles.themeColor, { backgroundColor: themeData.primary }]}
          />
          <View
            style={[
              styles.themeColor,
              { backgroundColor: themeData.secondary },
            ]}
          />
          <View
            style={[styles.themeColor, { backgroundColor: themeData.accent }]}
          />
        </View>
        <CustomText
          style={[styles.themeName, { color: themeData.textPrimary }]}
        >
          {themeData.name}
        </CustomText>
      </Button>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <View style={styles.header}>
        <Button onPress={handleBack} style={styles.backButton}>
          <Icon name="arrow-left" size={24} color={theme.textPrimary} />
        </Button>
        <CustomText style={[styles.title, { color: theme.textPrimary }]}>
          Settings
        </CustomText>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Theme Section */}
        <View style={styles.section}>
          <CustomText
            style={[styles.sectionTitle, { color: theme.textPrimary }]}
          >
            Theme
          </CustomText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.themeContainer}
          >
            {availableThemes.map(renderThemeOption)}
          </ScrollView>
        </View>

        {/* Audio Settings */}
        <View style={styles.section}>
          <CustomText
            style={[styles.sectionTitle, { color: theme.textPrimary }]}
          >
            Audio
          </CustomText>

          <View style={styles.settingRow}>
            <CustomText
              style={[styles.settingLabel, { color: theme.textSecondary }]}
            >
              Sound Effects
            </CustomText>
            <Switch
              trackColor={{ false: theme.surface, true: theme.primary }}
              thumbColor={settings.sound ? theme.accent : theme.textSecondary}
              onValueChange={(value) => toggleSetting("sound", value)}
              value={settings.sound}
            />
          </View>

          <View style={styles.settingRow}>
            <CustomText
              style={[styles.settingLabel, { color: theme.textSecondary }]}
            >
              Background Music
            </CustomText>
            <Switch
              trackColor={{ false: theme.surface, true: theme.primary }}
              thumbColor={settings.music ? theme.accent : theme.textSecondary}
              onValueChange={(value) => toggleSetting("music", value)}
              value={settings.music}
            />
          </View>
        </View>

        {/* Other Settings */}
        <View style={styles.section}>
          <CustomText
            style={[styles.sectionTitle, { color: theme.textPrimary }]}
          >
            Other
          </CustomText>

          <View style={styles.settingRow}>
            <CustomText
              style={[styles.settingLabel, { color: theme.textSecondary }]}
            >
              Vibration
            </CustomText>
            <Switch
              trackColor={{ false: theme.surface, true: theme.primary }}
              thumbColor={
                settings.vibration ? theme.accent : theme.textSecondary
              }
              onValueChange={(value) => toggleSetting("vibration", value)}
              value={settings.vibration}
            />
          </View>

          <Button
            onPress={handleResetProgress}
            style={[styles.resetButton, { backgroundColor: theme.error }]}
          >
            <CustomText style={[styles.resetButtonText, { color: "#FFFFFF" }]}>
              Reset Progress
            </CustomText>
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
  themeContainer: {
    flexDirection: "row",
  },
  themeOption: {
    width: 100,
    height: 100,
    borderRadius: 15,
    marginRight: 15,
    padding: 10,
    justifyContent: "space-between",
    alignItems: "center",
  },
  themePreview: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  themeColor: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  themeName: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  settingLabel: {
    fontSize: 16,
  },
  resetButton: {
    width: "100%",
    padding: 10,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});

export default SettingsScreen;
