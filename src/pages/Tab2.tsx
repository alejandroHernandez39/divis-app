//Pagina para convertir divisas (quetzales a dolares y viceversa)
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ConvertContainer from '../components/ConvertContainer';
import './Tab2.css';

const Tab2: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Convertidor de Divisas</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <ConvertContainer />
      </IonContent>
    </IonPage>
  );
}

export default Tab2;