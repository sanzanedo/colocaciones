
import { VerbPreposition } from '../types';

export const verbPrepositions: VerbPreposition[] = [
  // A
  { id: 'v1', verb: 'Acostumbrarse', preposition: 'a', meaning: 'Adquirir un hábito.', example: 'Me he acostumbrado a levantarme temprano.', italianNote: 'Abituarsi a.' },
  { id: 'v2', verb: 'Atreverse', preposition: 'a', meaning: 'Tener el valor de hacer algo.', example: 'No se atrevió a saltar desde el trampolín.', italianNote: 'Osare / Ardire.' },
  { id: 'v3', verb: 'Negarse', preposition: 'a', meaning: 'Decir que no a algo.', example: 'Se negó a firmar el contrato.', italianNote: 'Rifiutarsi di (ES: a).' },
  { id: 'v16', verb: 'Aspirar', preposition: 'a', meaning: 'Desear alcanzar algo.', example: 'Aspira a ser el director de la empresa.', italianNote: 'Aspirare a.' },
  { id: 'v17', verb: 'Renunciar', preposition: 'a', meaning: 'Dejar voluntariamente algo.', example: 'Renunció a su puesto por motivos personales.', italianNote: 'Rinunciare a.' },
  { id: 'v18', verb: 'Obligar', preposition: 'a', meaning: 'Hacer que alguien haga algo.', example: 'Me obligaron a repetir el examen.', italianNote: 'Obbligare a.' },
  { id: 'v19', verb: 'Aficionarse', preposition: 'a', meaning: 'Empezar a gustar algo mucho.', example: 'Se ha aficionado a la cocina japonesa.', italianNote: 'Appassionarsi a.' },
  { id: 'v36', verb: 'Acercarse', preposition: 'a', meaning: 'Ponerse cerca de algo/alguien.', example: 'Se acercó a la ventanilla para preguntar.', italianNote: 'Avvicinarsi a.' },
  { id: 'v37', verb: 'Comprometerse', preposition: 'a', meaning: 'Aceptar una obligación.', example: 'Se comprometió a entregar el trabajo el lunes.', italianNote: 'Impegnarsi a.' },
  { id: 'v38', verb: 'Dedicarse', preposition: 'a', meaning: 'Ocuparse de una actividad.', example: 'Se dedica a la investigación científica.', italianNote: 'Dedicarsi a.' },
  { id: 'v39', verb: 'Exponerse', preposition: 'a', meaning: 'Ponerse en situación de riesgo.', example: 'Te expones a una multa si aparcas aquí.', italianNote: 'Esporsi a.' },
  { id: 'v40', verb: 'Limitarse', preposition: 'a', meaning: 'No hacer más que algo.', example: 'Se limitó a decir que no sabía nada.', italianNote: 'Limitarsi a.' },
  { id: 'v41', verb: 'Tender', preposition: 'a', meaning: 'Tener inclinación a algo.', example: 'Los precios tienden a subir en verano.', italianNote: 'Tendere a.' },
  
  // DE
  { id: 'v4', verb: 'Arrepentirse', preposition: 'de', meaning: 'Sentir pesar por algo hecho.', example: 'Se arrepiente de haber dejado los estudios.', italianNote: 'Pentirsi di.' },
  { id: 'v5', verb: 'Quejarse', preposition: 'de', meaning: 'Expresar dolor o descontento.', example: 'Siempre se queja de la comida.', italianNote: 'Lamentarsi di.' },
  { id: 'v6', verb: 'Tratarse', preposition: 'de', meaning: 'Ser algo.', example: 'Se trata de un asunto urgente.', italianNote: 'Trattarsi di.' },
  { id: 'v20', verb: 'Acordarse', preposition: 'de', meaning: 'Traer algo a la memoria.', example: '¿Te acuerdas de nuestra primera cita?', italianNote: 'Ricordarsi di.' },
  { id: 'v21', verb: 'Olvidarse', preposition: 'de', meaning: 'Perder la memoria de algo.', example: 'Se olvidó de apagar el gas.', italianNote: 'Dimenticarsi di.' },
  { id: 'v22', verb: 'Enterarse', preposition: 'de', meaning: 'Saber una noticia.', example: 'Me acabo de enterar de tu boda.', italianNote: 'Venire a sapere.' },
  { id: 'v23', verb: 'Despedirse', preposition: 'de', meaning: 'Decir adiós.', example: 'Se despidió de todos antes de irse.', italianNote: 'Congedarsi da / Salutare.' },
  { id: 'v24', verb: 'Darse cuenta', preposition: 'de', meaning: 'Notar algo.', example: 'Se dio cuenta de que le faltaba la cartera.', italianNote: 'Accorgersi di.' },
  { id: 'v42', verb: 'Carecer', preposition: 'de', meaning: 'No tener algo.', example: 'Este informe carece de rigor científico.', italianNote: 'Mancare di.' },
  { id: 'v43', verb: 'Depender', preposition: 'de', meaning: 'Estar condicionado por algo.', example: 'Todo depende del tiempo que haga.', italianNote: 'Dipendere da (ES: de).' },
  { id: 'v44', verb: 'Desconfiar', preposition: 'de', meaning: 'No tener confianza.', example: 'Desconfía de las ofertas demasiado baratas.', italianNote: 'Diffidare di.' },
  { id: 'v45', verb: 'Disfrutar', preposition: 'de', meaning: 'Gozar de algo.', example: 'Disfruta de una salud envidiable.', italianNote: 'Godere di.' },
  { id: 'v46', verb: 'Hartarse', preposition: 'de', meaning: 'Cansarse de algo.', example: 'Estoy harto de tus mentiras.', italianNote: 'Stufarsi di.' },
  { id: 'v47', verb: 'Prescindir', preposition: 'de', meaning: 'Pasar sin algo.', example: 'No puedo prescindir del café por la mañana.', italianNote: 'Fare a meno di.' },
  { id: 'v48', verb: 'Reírse', preposition: 'de', meaning: 'Burlarse.', example: 'No te rías de sus problemas.', italianNote: 'Ridere di.' },
  { id: 'v49', verb: 'Sorprenderse', preposition: 'de', meaning: 'Sentir sorpresa.', example: 'Me sorprendí de verlo allí.', italianNote: 'Sorprendersi di.' },

  // EN
  { id: 'v7', verb: 'Confiar', preposition: 'en', meaning: 'Tener fe en alguien.', example: 'Confío en que todo saldrá bien.', italianNote: 'Confidare in.' },
  { id: 'v8', verb: 'Insistir', preposition: 'en', meaning: 'Persistir en algo.', example: 'Insistió en pagar la cena.', italianNote: 'Insistere su (ES: en).' },
  { id: 'v9', verb: 'Fijarse', preposition: 'en', meaning: 'Prestar atención a un detalle.', example: 'Fíjate en ese cuadro.', italianNote: 'Fare caso a.' },
  { id: 'v25', verb: 'Pensar', preposition: 'en', meaning: 'Tener algo en la mente.', example: 'Pienso en ti todo el tiempo.', italianNote: 'Pensare a (ES: en).' },
  { id: 'v26', verb: 'Tardar', preposition: 'en', meaning: 'Emplear tiempo.', example: 'Tardó dos horas en llegar.', italianNote: 'Impiegarci... a (ES: en).' },
  { id: 'v27', verb: 'Especializarse', preposition: 'en', meaning: 'Dedicar estudio a un área.', example: 'Se especializó en derecho penal.', italianNote: 'Specializzarsi in.' },
  { id: 'v28', verb: 'Participar', preposition: 'en', meaning: 'Formar parte de algo.', example: 'Participó en el concurso de baile.', italianNote: 'Partecipare a (ES: en).' },
  { id: 'v50', verb: 'Basarse', preposition: 'en', meaning: 'Tener fundamento.', example: 'Su teoría se basa en hechos reales.', italianNote: 'Basarsi su (ES: en).' },
  { id: 'v51', verb: 'Centrarse', preposition: 'en', meaning: 'Focalizar la atención.', example: 'Debemos centrarnos en lo importante.', italianNote: 'Concentrarsi su (ES: en).' },
  { id: 'v52', verb: 'Colaborar', preposition: 'en', meaning: 'Ayudar en una tarea.', example: 'Colaboró en la redacción del libro.', italianNote: 'Collaborare a (ES: en).' },
  { id: 'v53', verb: 'Consistir', preposition: 'en', meaning: 'Estar compuesto de.', example: 'El examen consiste en tres partes.', italianNote: 'Consistere in.' },
  { id: 'v54', verb: 'Empeñarse', preposition: 'en', meaning: 'Insistir con tenacidad.', example: 'Se empeñó en venir aunque estaba enfermo.', italianNote: 'Ostinarsi a (ES: en).' },
  { id: 'v55', verb: 'Molestarse', preposition: 'en', meaning: 'Tomarse la molestia.', example: 'Ni siquiera se molestó en saludar.', italianNote: 'Disturbarsi a (ES: en).' },
  { id: 'v56', verb: 'Quedar', preposition: 'en', meaning: 'Acordar algo.', example: 'Quedamos en vernos a las seis.', italianNote: 'Mettersi d\'accordo di.' },
  
  // CON
  { id: 'v10', verb: 'Contar', preposition: 'con', meaning: 'Tener disponible a alguien o algo.', example: 'Cuento con tu ayuda.', italianNote: 'Contare su (ES: con).' },
  { id: 'v11', verb: 'Soñar', preposition: 'con', meaning: 'Ver imágenes durmiendo.', example: 'Anoche soñé con tigres.', italianNote: 'Sognare (di) (ES: con).' },
  { id: 'v12', verb: 'Conformarse', preposition: 'con', meaning: 'Aceptarse con algo.', example: 'No me conformo con esto.', italianNote: 'Accontentarsi di (ES: con).' },
  { id: 'v29', verb: 'Casarse', preposition: 'con', meaning: 'Unirse in matrimonio.', example: 'Se casó con su novia.', italianNote: 'Sposarsi con.' },
  { id: 'v30', verb: 'Amenazar', preposition: 'con', meaning: 'Dar a entender un castigo.', example: 'Amenazó con irse.', italianNote: 'Minacciare di (ES: con).' },
  { id: 'v31', verb: 'Relacionarse', preposition: 'con', meaning: 'Tener trato.', example: 'Se relaciona con gente influyente.', italianNote: 'Relazionarsi con.' },
  { id: 'v57', verb: 'Asociarse', preposition: 'con', meaning: 'Unirse a otros.', example: 'Se asoció con su hermano para el negocio.', italianNote: 'Associarsi con.' },
  { id: 'v58', verb: 'Bastar', preposition: 'con', meaning: 'Ser suficiente.', example: 'Basta con decir la verdad.', italianNote: 'Bastare (ES: con).' },
  { id: 'v59', verb: 'Comparar', preposition: 'con', meaning: 'Establecer semejanzas.', example: 'No me compares con él.', italianNote: 'Paragonare a (ES: con).' },
  { id: 'v60', verb: 'Enfrentarse', preposition: 'con', meaning: 'Hacer frente.', example: 'Se enfrentó con sus miedos.', italianNote: 'Affrontare.' },
  { id: 'v61', verb: 'Meterse', preposition: 'con', meaning: 'Molestar a alguien.', example: 'No te metas con los más débiles.', italianNote: 'Prendersela con.' },
  { id: 'v62', verb: 'Tropezar', preposition: 'con', meaning: 'Chocar o encontrar por azar.', example: 'Tropecé con una piedra.', italianNote: 'Inciampare in (ES: con).' },
  
  // POR
  { id: 'v13', verb: 'Preocuparse', preposition: 'por', meaning: 'Sentir inquietud.', example: 'Se preocupa por sus hijos.', italianNote: 'Preoccuparsi per.' },
  { id: 'v14', verb: 'Esforzarse', preposition: 'por', meaning: 'Hacer un gran esfuerzo.', example: 'Se esfuerza por mejorar.', italianNote: 'Sforzarsi di (ES: por).' },
  { id: 'v32', verb: 'Interesarse', preposition: 'por', meaning: 'Mostrar curiosidad.', example: 'Se interesó por el precio.', italianNote: 'Interessarsi a.' },
  { id: 'v33', verb: 'Preguntar', preposition: 'por', meaning: 'Pedir información.', example: 'Juan preguntó por ti.', italianNote: 'Chiedere di.' },
  { id: 'v63', verb: 'Abogar', preposition: 'por', meaning: 'Defender una causa.', example: 'Abogó por la paz en el mundo.', italianNote: 'Patrocinare / Sostenere.' },
  { id: 'v64', verb: 'Brindar', preposition: 'por', meaning: 'Manifestar buenos deseos.', example: 'Brindamos por el cumpleañero.', italianNote: 'Brindare a (ES: por).' },
  { id: 'v65', verb: 'Optar', preposition: 'por', meaning: 'Elegir una opción.', example: 'Optó por la carrera de medicina.', italianNote: 'Scegliere di.' },
  { id: 'v66', verb: 'Sustituir', preposition: 'por', meaning: 'Poner algo en lugar de otro.', example: 'Sustituyó el azúcar por sacarina.', italianNote: 'Sostituire con (ES: por).' },
  { id: 'v67', verb: 'Votar', preposition: 'por', meaning: 'Dar el voto.', example: 'Votó por el candidato más joven.', italianNote: 'Votare per.' },
  { id: 'v71', verb: 'Sentirse atraído', preposition: 'por', meaning: 'Sentir atracción o interés.', example: 'Se siente muy atraído por la cultura japonesa.', italianNote: 'Sentirsi attratto da (ES: por).' },
  
  // PARA
  { id: 'v15', verb: 'Servir', preposition: 'para', meaning: 'Tener utilidad.', example: 'Sirve para abrir botellas.', italianNote: 'Servire a (ES: para).' },
  { id: 'v34', verb: 'Prepararse', preposition: 'para', meaning: 'Estar listo.', example: 'Se prepara para el viaje.', italianNote: 'Prepararsi per.' },
  { id: 'v35', verb: 'Habilitar', preposition: 'para', meaning: 'Hacer apto.', example: 'Habilita para el ejercicio legal.', italianNote: 'Abilitare a.' },
  { id: 'v68', verb: 'Autorizar', preposition: 'para', meaning: 'Dar permiso.', example: 'Me han autorizado para entrar.', italianNote: 'Autorizzare a (ES: para).' },
  { id: 'v69', verb: 'Capacitar', preposition: 'para', meaning: 'Hacer capaz.', example: 'Este curso capacita para el liderazgo.', italianNote: 'Capacitare a (ES: para).' },
  { id: 'v70', verb: 'Estar', preposition: 'para', meaning: 'Estar a punto de.', example: 'Estaba para salir cuando llamaste.', italianNote: 'Stare per.' }
];
