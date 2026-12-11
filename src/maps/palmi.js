// Mappa prototipo: quartieri e punti d'interesse sono schematici, non ancora georeferenziati.
export const PALMI_MAP = {
 name:'Centro di Palmi', width:48, height:36, tile:16,
 landmarks:[
  {id:'centro',name:'Piazza centrale',x:22,y:15,kind:'square',text:'Sei nel centro di Palmi. Da qui puoi iniziare a esplorare.'},
  {id:'pokemon-center',name:'Centro Pokémon',x:12,y:9,kind:'center',text:'Benvenuto al Centro Pokémon! Qui potrai curare la tua squadra.'},
  {id:'gym',name:'Palestra di Palmi',x:37,y:10,kind:'gym',text:'La palestra è ancora in costruzione. Torna più avanti!'},
  {id:'beach',name:'Verso la costa',x:24,y:31,kind:'beach',text:'La strada scende verso la costa e il mare.'},
  {id:'shop',name:'Negozio',x:9,y:22,kind:'shop',text:'Il negozio aprirà in una prossima versione.'}
 ]
};
