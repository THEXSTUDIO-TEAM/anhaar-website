import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import {cpSync} from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
export default defineConfig({base:'./',plugins:[react(),{name:'preserve-original-gallery-assets',closeBundle(){cpSync(fileURLToPath(new URL('./assets',import.meta.url)),fileURLToPath(new URL('./dist/assets',import.meta.url)),{recursive:true});cpSync(fileURLToPath(new URL('./fonts',import.meta.url)),fileURLToPath(new URL('./dist/fonts',import.meta.url)),{recursive:true});}}],resolve:{alias:{'@':fileURLToPath(new URL('.',import.meta.url))}},server:{host:'0.0.0.0',port:3000,strictPort:true,allowedHosts:true},preview:{host:'0.0.0.0',allowedHosts:true},build:{outDir:'dist',emptyOutDir:true}});
