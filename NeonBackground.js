import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Circle } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

const NeonBackground = () => {
  return (
    <View style={styles.container}>
      {/* Base dark background */}
      <View style={styles.darkBg} />
      
      {/* Stars */}
      {Array.from({ length: 50 }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.star,
            {
              left: Math.random() * width,
              top: Math.random() * height,
              opacity: Math.random() * 0.8 + 0.2,
            },
          ]}
        />
      ))}
      
      {/* Neon circles/waves */}
      <Svg style={styles.neonWaves} width={width} height={height}>
        <Defs>
          <LinearGradient id="pinkCircle" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#f20df2" stopOpacity="0.8" />
            <Stop offset="100%" stopColor="#ff005c" stopOpacity="0.3" />
          </LinearGradient>
          <LinearGradient id="blueCircle" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#00f3ff" stopOpacity="0.8" />
            <Stop offset="100%" stopColor="#7CFF00" stopOpacity="0.3" />
          </LinearGradient>
        </Defs>
        
        {/* Pink neon circle */}
        <Circle
          cx={width * 0.2}
          cy={height * 0.3}
          r="120"
          fill="none"
          stroke="url(#pinkCircle)"
          strokeWidth="3"
          opacity="0.6"
        />
        
        {/* Blue neon circle */}
        <Circle
          cx={width * 0.8}
          cy={height * 0.7}
          r="100"
          fill="none"
          stroke="url(#blueCircle)"
          strokeWidth="3"
          opacity="0.6"
        />
        
        {/* Curved neon lines */}
        <Path
          d={`M0,${height * 0.6} Q${width * 0.3},${height * 0.4} ${width * 0.6},${height * 0.5} T${width},${height * 0.3}`}
          fill="none"
          stroke="#f20df2"
          strokeWidth="2"
          opacity="0.7"
        />
        
        <Path
          d={`M0,${height * 0.8} Q${width * 0.4},${height * 0.6} ${width * 0.7},${height * 0.7} T${width},${height * 0.5}`}
          fill="none"
          stroke="#00f3ff"
          strokeWidth="2"
          opacity="0.7"
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  darkBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#07000f',
  },
  star: {
    position: 'absolute',
    width: 2,
    height: 2,
    backgroundColor: 'white',
    borderRadius: 1,
  },
  neonWaves: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});

export default NeonBackground;