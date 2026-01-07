import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';

export interface CelebrationRef {
  start: () => void;
}

const CelebrationOverlay = forwardRef<CelebrationRef, {}>((props, ref) => {
  const cannonRef = useRef<ConfettiCannon>(null);

  useImperativeHandle(ref, () => ({
    start: () => {
      cannonRef.current?.start();
    },
  }));

  return (
    <View style={styles.container} pointerEvents="none">
      <ConfettiCannon
        ref={cannonRef}
        count={200}
        origin={{ x: -10, y: 0 }}
        autoStart={false}
        fadeOut={true}
        fallSpeed={3000}
        colors={['#2563EB', '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE']}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9999,
    elevation: 9999,
  },
});

export default CelebrationOverlay;
