import { Title, View } from '@base';
import { StyleSheet } from 'react-native';
import { useNavigator } from 'alambre';
import { useLang, useLightDark } from '@config';
import { BorderButton } from 'node_modules/alambre/dist/components/base/input/buttons';

export default () => {
  const {
    theme: {
      color,
      text: {
        subTitle,
      },
    },
  } = useLightDark();
  const { navigate } = useNavigator();
  const {
    lang: {
      pages: {
        home: { title },
        play: { title: playTitle },
        configuration: { title: configurationTitle },
      },
    },
  } = useLang();

  const buttons = [
    {
      label: playTitle,
      goTo: 'play',
    },
    {
      label: configurationTitle,
      goTo: 'configuration',
    },
  ];

  return (
    <View style={styles.contenedor}>
      <Title text={title} />
      {
        buttons.map(({ label, goTo }, i) => (
          <BorderButton
            label={label}
            style={{ width: '70%' }}
            textStyle={{
              color,
              borderColor: color,
              textAlign: 'center',
              borderWidth: 2,
              borderRadius: 15,
              padding: 15,
              ...subTitle,
            }}
            onPressOut={() => navigate(goTo)}
            key={i}
          />
        ))
      }
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    justifyContent: 'center',
    alignItems: 'center',
    aspectRatio: 1,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
  },
  buttonPart: {
    height: '10%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrow: {
    height: 15,
    aspectRatio: 3,
  },
  buttonLabel: {
    textAlign: 'center',
    textAlignVertical: 'center',
  },
});
