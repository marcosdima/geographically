import { StyleSheet, View } from 'react-native';
import CapitalFrom from '../geo/questions/CapitalFrom';

export default () => {
  return (
    <View style={styles.container}>
      <CapitalFrom target='AR' onSelectAnswer={(a) => console.log('Selected: ', a)}/>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 80,
    justifyContent: 'flex-start',
    height: '100%',
    paddingHorizontal: 16,
  },
});
