
import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import {
  StatusBar,
  View,
  StyleSheet,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createContext, useContext, useEffect, useRef, useState } from 'react';

const BLUE = '#1456B8';
const GREY = '#718096';

const TabBarContext = createContext<(visible: boolean) => void>(() => {});

export function useTabBarScroll() {
  return useContext(TabBarContext);
}

function TabIcon({ name, color, focused }: any) {
  return (
    <View style={[styles.iconWrap, focused && styles.activeIconWrap]}>
      <SymbolView name={name} tintColor={color} size={25} />
    </View>
  );
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const [visible, setVisible] = useState(true);
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: visible ? 0 : 110,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [visible, translateY]);

  return (
    <TabBarContext.Provider value={setVisible}>
      <>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="#FFFFFF"
          translucent={false}
        />

        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: BLUE,
            tabBarInactiveTintColor: GREY,

            tabBarBackground: () => (
              <View style={styles.barBackground} />
            ),

            tabBarStyle: {
              position: 'absolute',
              left: 14,
              right: 14,
              bottom: insets.bottom + 9,
              height: 76,
              paddingTop: 9,
              paddingBottom: 6,

              backgroundColor: '#FFFFFF',
              borderTopWidth: 0,
              borderWidth: 0,
              borderRadius: 38,

              elevation: 24,
              shadowColor: '#233B5D',
              shadowOffset: { width: 0, height: 7 },
              shadowOpacity: 0.24,
              shadowRadius: 14,

              transform: [{ translateY }],
            },

            tabBarItemStyle: {
              borderRadius: 25,
            },

            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '800',
              marginTop: 3,
            },

            tabBarHideOnKeyboard: true,
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: 'Home',
              tabBarIcon: ({ color, focused }) => (
                <TabIcon name={{ ios: 'house.fill', android: 'home', web: 'home' }} color={color} focused={focused} />
              ),
            }}
          />

          <Tabs.Screen
            name="customers"
            options={{
              title: 'Customers',
              tabBarIcon: ({ color, focused }) => (
                <TabIcon name={{ ios: 'person.2.fill', android: 'people', web: 'users' }} color={color} focused={focused} />
              ),
            }}
          />

          <Tabs.Screen
            name="payments"
            options={{
              title: 'Payments',
              tabBarIcon: ({ color, focused }) => (
                <TabIcon name={{ ios: 'creditcard.fill', android: 'payment', web: 'credit-card' }} color={color} focused={focused} />
              ),
            }}
          />

          <Tabs.Screen
            name="packages"
            options={{
              title: 'Packages',
              tabBarIcon: ({ color, focused }) => (
                <TabIcon name={{ ios: 'wifi', android: 'wifi', web: 'wifi' }} color={color} focused={focused} />
              ),
            }}
          />

          <Tabs.Screen
            name="more"
            options={{
              title: 'More',
              tabBarIcon: ({ color, focused }) => (
                <TabIcon name={{ ios: 'square.grid.2x2.fill', android: 'apps', web: 'grid' }} color={color} focused={focused} />
              ),
            }}
          />

          <Tabs.Screen name="two" options={{ href: null }} />
          <Tabs.Screen name="explore" options={{ href: null }} />
        </Tabs>
      </>
    </TabBarContext.Provider>
  );
}

const styles = StyleSheet.create({
  barBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FFFFFF',
    borderRadius: 38,
    borderWidth: 0,
    overflow: 'hidden',
  },

  iconWrap: {
    width: 42,
    height: 34,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeIconWrap: {
    backgroundColor: '#E5EEFF',
    borderWidth: 1,
    borderColor: '#C9DCFF',
  },
});
