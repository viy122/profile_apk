import { CustomDrawerContent } from '@/components/CustomDrawerContent';
import { Feather } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';

export default function DrawerLayout() {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerType: 'front',
        headerStyle: { backgroundColor: '#0B1220' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '800', fontSize: 18 },
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: '#FFFFFF' },
        drawerStyle: { width: 300 },
      }}>
      <Drawer.Screen
        name="index"
        options={{
          title: 'Home',
          drawerIcon: ({ color, size }) => <Feather name="home" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="skills"
        options={{
          title: 'Skills',
          drawerIcon: ({ color, size }) => <Feather name="award" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="projects"
        options={{
          title: 'Projects',
          drawerIcon: ({ color, size }) => <Feather name="grid" size={size} color={color} />,
        }}
      />
      <Drawer.Screen
        name="contact"
        options={{
          title: 'Contact',
          drawerIcon: ({ color, size }) => <Feather name="mail" size={size} color={color} />,
        }}
      />
    </Drawer>
  );
}
