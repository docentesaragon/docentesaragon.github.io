#!/usr/bin/env python3
"""Puerta horaria de los reintentos del robot semanal (la usa .github/workflows/semanal.yml).

GitHub programa las tareas en hora UTC, pero Aragón cambia de hora dos veces al año (UTC+1 en invierno, UTC+2 en verano).
Desde la v3.11 las pasadas rápidas van cada media hora, todos los días, entre las 6 y las 14 UTC (y desde el reloj externo cron-job.org),
y esta puerta deja pasar solo las que, en hora de Aragón, caen entre las 08:00 y las 14:59 (invierno 7-13 UTC, verano 6-12 UTC). Además, si GitHub retrasa una ejecución hasta la noche
(ocurre: a veces horas), la puerta la para y no se publica nada de madrugada.

Las demás ejecuciones (la de siempre de la tarde, la del domingo y las lanzadas a mano) no pasan por la puerta: siempre siguen.

    python3 puerta_horaria.py --reintento          # escribe seguir=si|no en $GITHUB_OUTPUT (y en pantalla)
    python3 puerta_horaria.py                      # (sin --reintento) siempre «si»
    python3 puerta_horaria.py --reintento --ahora 2026-11-06T13:05:00+00:00   # para probar
"""
import argparse
import datetime as dt
import os
import sys
from zoneinfo import ZoneInfo

DESDE, HASTA = 8, 14           # horas de Aragón, ambas incluidas (08:00 a 14:59)
ZONA = ZoneInfo("Europe/Madrid")


def permitido(reintento, ahora=None):
    """(seguir, hora_en_aragon). `ahora` debe llevar zona horaria; por defecto, el momento actual."""
    ahora = (ahora or dt.datetime.now(dt.timezone.utc)).astimezone(ZONA)
    return (not reintento) or DESDE <= ahora.hour <= HASTA, ahora


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--reintento", action="store_true", help="esta ejecución es uno de los reintentos horarios de la tarde")
    ap.add_argument("--ahora", help="momento ISO 8601 con zona (solo para pruebas)")
    a = ap.parse_args()
    ahora = dt.datetime.fromisoformat(a.ahora) if a.ahora else None
    if ahora is not None and ahora.tzinfo is None:
        sys.exit("--ahora necesita zona horaria, p. ej. 2026-11-06T13:05:00+00:00")
    seguir, local = permitido(a.reintento, ahora)
    if a.reintento:
        print(f"Son las {local:%H:%M} en Aragón: " + (f"dentro del tramo {DESDE}:00-{HASTA}:59, el robot sigue." if seguir else f"fuera del tramo {DESDE}:00-{HASTA}:59 (esta pasada es solo por el cambio de hora), no se hace nada."))
    else:
        print(f"Son las {local:%H:%M} en Aragón: ejecución normal, el robot sigue.")
    salida = os.environ.get("GITHUB_OUTPUT")
    if salida:
        with open(salida, "a", encoding="utf-8") as f:
            f.write("seguir=" + ("si" if seguir else "no") + "\n")
    print("seguir=" + ("si" if seguir else "no"))


if __name__ == "__main__":
    main()
