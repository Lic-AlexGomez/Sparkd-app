import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Defs, Pattern, Rect, Line } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

export const NeonGrid = () => (
  <View style={styles.container}>
    <Svg width={width} height={height} style={styles.grid}>
      <Defs>
        <Pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <Line x1="0" y1="0" x2="40" y2="0" stroke="rgba(242,13,242,0.1)" strokeWidth="1" />
          <Line x1="0" y1="0" x2="0" y2="40" stroke="rgba(0,243,255,0.1)" strokeWidth="1" />
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#grid)" />
    </Svg>
  </View>
);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  grid: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});