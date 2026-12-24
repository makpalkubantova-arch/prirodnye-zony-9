/* Нәтижені залдағы экранға жеткізу: тек лақап ат пен сандар жіберіледі (ашық MQTT арнасы) */
const ROOM='aralsem-mk-2026/v1/';
const BROKERS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const links=()=>typeof mqtt==='undefined'?[]:BROKERS.map(u=>mqtt.connect(u,{reconnectPeriod:4000,connectTimeout:8000}));
