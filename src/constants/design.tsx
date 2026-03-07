import React from 'react';
import {
    Music, Baby, Headphones, Heart, Sparkles, Car, Camera, Coffee, Users
} from 'lucide-react';

export const CORES = {
    azulPrincipal: '#0A2563',
    azulClaro: '#1E63B5',
    laranja: '#F7931E',
    fundo: '#F8FAFC'
};

export const LOGO_PADRAO = "/logo.png";
export const LOGO_BRANCA = "/logo_branca.png";

export const obterCorMinisterio = (nome: string) => {
    const n = (nome || '').toLowerCase();
    if (n.includes('louvor') || n.includes('música')) return '#8B5CF6';
    if (n.includes('infantil') || n.includes('kids')) return '#EC4899';
    if (n.includes('som') || n.includes('mídia')) return '#06B6D4';
    if (n.includes('recepção') || n.includes('boas vindas')) return '#F59E0B';
    if (n.includes('intercessão') || n.includes('oração')) return '#10B981';
    return '#1E63B5';
};

export const obterIconeMinisterio = (nome: string, size = 20) => {
    const n = (nome || '').toLowerCase();
    if (n.includes('louvor') || n.includes('música') || n.includes('banda')) return <Music size={size} />;
    if (n.includes('infantil') || n.includes('kids') || n.includes('criança')) return <Baby size={size} />;
    if (n.includes('som') || n.includes('mídia') || n.includes('projeção') || n.includes('áudio')) return <Headphones size={size} />;
    if (n.includes('recepção') || n.includes('boas vindas') || n.includes('acolhimento')) return <Heart size={size} />;
    if (n.includes('intercessão') || n.includes('oração')) return <Sparkles size={size} />;
    if (n.includes('estacionamento') || n.includes('segurança')) return <Car size={size} />;
    if (n.includes('fotografia') || n.includes('filmagem')) return <Camera size={size} />;
    if (n.includes('café') || n.includes('cozinha')) return <Coffee size={size} />;
    return <Users size={size} />;
};
