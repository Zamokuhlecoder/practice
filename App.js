// Import necessary components and libraries from React Native and Expo
// Import core React Native components for building the UI
import { StyleSheet, Text, View } from 'react-native';

// Import React Navigation components for screen navigation
// NavigationContainer: The main container that manages navigation state
import { NavigationContainer } from '@react-navigation/native';

// Import stack navigator for creating a stack-based navigation
// Stack navigator allows screens to be pushed on top of each other
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import our custom screen components (the screens we created under app/screens)
// These are the screens that will be displayed in our app
import HomeScreen from './app/screens/HomeScreen';
import DetailsScreen from './app/screens/DetailsScreen';

// Main App component - this is the root component of our application
// Every React Native app must have a default export component
export default function App() {
  // Create a stack navigator instance
  // This will handle the navigation between different screens
  const Stack = createNativeStackNavigator();
  
  // Return the JSX (JavaScript XML) that defines our app structure
  return (
    // NavigationContainer wraps our entire app and provides navigation context
    <NavigationContainer>
      {/* initialRouteName specifies which screen to show first */}
      <Stack.Navigator initialRouteName="Home">
        {/* Define each screen in our navigation stack */}
        {/* name: unique identifier for the screen */}
        {/* component: the actual component to render (the imported screens)*/}
        {/* options: configuration for the screen (like hiding the header) */}
        <Stack.Screen name="Home" component={HomeScreen} options={{headerShown: false}}/>
        <Stack.Screen name="Details" component={DetailsScreen} options={{headerShown: false}}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,                    
    backgroundColor: '#fff',     
    alignItems: 'center',        
    justifyContent: 'center',    
  },
});
