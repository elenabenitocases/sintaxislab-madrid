# SintaxisLab Madrid · Morfosintaxis NGLE (ESO y Bachillerato)

Aplicación web interactiva para trabajar el análisis morfosintáctico de oraciones simples y compuestas siguiendo la **Nueva gramática de la lengua española (NGLE)** y el **Glosario de términos gramaticales (GTG)** de la RAE-ASALE, organizada por los niveles, competencias y criterios de evaluación del currículo LOMLOE de la **Comunidad de Madrid** (*Decreto 65/2022* para ESO y *Decreto 64/2022* para Bachillerato · Competencia Específica 9).

## Funcionalidades principales

- **Práctica guiada con retroalimentación antes de la solución**: el alumnado identifica estructura, sujeto y constituyentes paso a paso recibiendo diagnóstico de errores (pruebas de concordancia, pronominalización, argumento vs. adjunto, CRég vs. CC, CPvo vs. CCM/Atributo, relativas libres vs. construcciones) y 3 pistas progresivas antes de desbloquear el análisis completo.
- **Visor interactivo de Cajas Sintácticas**: niveles horizontales anidados bajo la oración (estilo ESO/Bachillerato y PAU Madrid), con morfología desplegable, equivalencia tradicional opcional e inspector NGLE al hacer clic en cada palabra o caja.
- **Analizador libre de oraciones simples y compuestas**: modo híbrido con banco curado NGLE + integración con **Gemini API** (en modo Tutoría Socrática o Solución Directa).
- **Teoría propia escaneada del docente**: pestaña dedicada para pegar esquemas o subir archivos escaneados (PDF, PNG, JPG, TXT/MD) que se inyectan como criterio prioritario en el análisis de la IA.
- **Preparada para EducaMadrid (Moodle) y acceso por enlace web**: soporta parámetros URL (`?nivel=2bach&modo=practica&embed=1`), cabeceras CSP permisivas para `*.educa.madrid.org` y un generador automático de código `<iframe>`.

## Ejecución local inmediata (sin instalar Node.js)

Desde la carpeta del proyecto (`d:\app lengua`):

```powershell
python -m http.server 8000
```

Abre `http://localhost:8000` en tu navegador.

## Despliegue gratuito en la web (Vercel o Netlify) para incrustar en EducaMadrid

1. Sube esta carpeta a un repositorio en GitHub (o arrástrala en Netlify / impórtala en Vercel).
2. En el panel de **Variables de entorno** (Environment Variables) de Vercel o Netlify, añade:
   - Nombre: `GEMINI_API_KEY`
   - Valor: tu clave gratuita de [Google AI Studio](https://aistudio.google.com/apikey)
3. Despliega el proyecto: obtendrás un enlace `https://tu-app.vercel.app` (o `.netlify.app`).
4. Abre la pestaña **Teoría, Apuntes y Moodle → EducaMadrid (Moodle) e IA** dentro de la propia aplicación para generar el enlace directo o el código `<iframe>` personalizado por curso (1.º ESO a 2.º Bachillerato) y pegarlo en Moodle de EducaMadrid (*Página* o *Área de texto y medios* → botón HTML `</>`).
