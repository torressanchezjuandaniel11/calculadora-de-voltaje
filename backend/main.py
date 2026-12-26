
import os
import json
import base64

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from openai import OpenAI

app = FastAPI(title="ElectroFormulas API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def inicio():
    return {"mensaje": "Servidor ElectroFormulas funcionando"}

@app.post("/analizar")
async def analizar_imagen(imagen: UploadFile = File(...)):

    tipos_permitidos = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ]

    if imagen.content_type not in tipos_permitidos:
        raise HTTPException(
            status_code=400,
            detail="Formato no permitido. Utiliza JPG, PNG o WEBP."
        )

    contenido = await imagen.read()

    if len(contenido) > 8 * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail="La imagen no debe superar los 8 MB."
        )

    api_key = os.getenv("OPENAI_API_KEY")

    if not api_key:
        raise HTTPException(
            status_code=503,
            detail="El servicio de inteligencia artificial no está configurado."
        )

    cliente = OpenAI(api_key=api_key)

    imagen_base64 = base64.b64encode(contenido).decode("utf-8")

    respuesta = cliente.responses.create(
        model=os.getenv("OPENAI_MODEL", "gpt-6.3-astra"),
        input=[
            {
                "role": "user",
                "content": [
                    {
                        "type": "input_text",
                        "text": """
                        Analiza esta imagen de un ejercicio de electrónica.

                        Identifica los componentes, sus valores,
                        unidades y conexiones visibles.

                        No inventes valores que no puedas leer.
                        Si un valor no es legible, indícalo como desconocido.
                        Si la conexión no es clara, solicita confirmación.

                        Responde únicamente con JSON válido con esta estructura:

                        {
                          "descripcion": "Descripción del ejercicio",
                          "componentes": [
                            {
                              "nombre": "R1",
                              "tipo": "resistencia",
                              "valor": 100,
                              "unidad": "ohmios",
                              "confianza": "alta"
                            }
                          ],
                          "conexiones": [],
                          "datos_dudosos": [],
                          "tipo_circuito": "mixto"
                        }
                        """
                    },
                    {
                        "type": "input_image",
                        "image_url": (
                            "data:" + imagen.content_type +
                            ";base64," + imagen_base64
                        ),
                        "detail": "high"
                    }
                ]
            }
        ]
    )

    texto = respuesta.output_text

    try:
        resultado = json.loads(texto)
    except json.JSONDecodeError:
        raise HTTPException(
            status_code=502,
            detail="No se pudo interpretar el análisis. Intenta con otra imagen."
        )

    return resultado
