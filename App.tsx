import { useState } from 'react'
import { Button, StyleSheet, Text, View } from 'react-native'
import { CameraView, useCameraPermissions } from 'expo-camera'

export default function App() {
  // Kameran lupa ja funktio luvan pyytämiseen
  const [permission, requestPermission] = useCameraPermissions()

  // Luettu viivakoodi (null = ei vielä luettu)
  const [scannedCode, setScannedCode] = useState<string | null>(null)

  // Lupaa ladataan vielä
  if (!permission) {
    return <View />
  }

  // Lupaa ei ole annettu -> pyydetään sitä
  if (!permission.granted) {
    return (
      <View style={styles.centered}>
        <Text>Sovellus tarvitsee luvan käyttää kameraa</Text>
        <Button title="Anna lupa" onPress={requestPermission} />
      </View>
    );
  }

  // Kutsutaan kun kamera tunnistaa viivakoodin
  const handleBarcodeScanned = ({ data }: { data: string }) => {
    setScannedCode(data)
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8'] }}
        // Kun koodi on luettu, lukeminen pysäytetään
        onBarcodeScanned={scannedCode ? undefined : handleBarcodeScanned}
      />

      {/* Tulos näytetään vasta kun koodi on luettu */}
      {scannedCode && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>Barcode: {scannedCode}</Text>
          <Button title="Scan again" onPress={() => setScannedCode(null)} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  camera: {
    flex: 1,
  },
  resultBox: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  resultText: {
    color: 'white',
    fontSize: 18,
    marginBottom: 8,
  },
});