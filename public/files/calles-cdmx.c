#include <stdio.h>

#define MAX_CALLES 10

char nombreCalle[MAX_CALLES][40] = {
    "Presidente Masaryk",
    "Prado Norte",
    "Vasco de Quiroga",
    "Bosque de Duraznos",
    "Boulevard Interlomas",
    "Jesus del Monte",
    "Avenida Mexico 1968",
    "Avenida Ojo de Agua",
    "Avenida Luis Cabrera",
    "Calle Rio Eslava"
};

char colonia[MAX_CALLES][40] = {
    "Polanco V Seccion",
    "Lomas de Chapultepec",
    "Santa Fe",
    "Bosques de las Lomas",
    "Hacienda de las Palmas",
    "Jesus del Monte",
    "Pedregal de San Nicolas",
    "Lomas de San Bernabe",
    "San Jeronimo Lidice",
    "Pueblo Nuevo Alto"
};

int deterioro[MAX_CALLES];
int danosObservados[MAX_CALLES];
int diasEspera[MAX_CALLES];
float prioridad[MAX_CALLES];
int costo[MAX_CALLES];
int reparada[MAX_CALLES];

int datosCapturados = 0;
int simulacionHecha = 0;
int presupuestoTotal = 0;
int presupuestoRestante = 0;
int gastoTotal = 0;

int leerEntero(void);
void mostrarMenu(void);
void mostrarCatalogo(void);
void mostrarCriterios(void);
void capturarDatos(void);
int nivelPorDias(int dias);
float calcularPrioridad(int det, int danos, int nivel);
int calcularCosto(int det, int danos);
void intercambiarCalles(int i, int j);
void ordenarPorPrioridad(void);
void actualizarPrioridades(void);
void mostrarBarraPrioridad(float p);
void mostrarRazon(int det, int danos, int dias);
void mostrarReporte(void);
void simularPresupuesto(void);
void mostrarResumen(void);
void mostrarEstadisticas(void);

int leerEntero(void) {
    int valor;

    while (scanf("%d", &valor) != 1) {
        while (getchar() != '\n')
            ;
        printf("Eso no es un numero, intenta de nuevo: ");
    }

    return valor;
}

int main(void) {
    int opcion;

    printf("\n");
    printf(" SISTEMA PARA DECIDIR QUE CALLES REPARAR PRIMERO\n");
    printf(" Ciudad de Mexico\n");
    printf(" Elaborado por Gabriel Attie Bucay\n");
    printf("\n");

    do {
        mostrarMenu();
        opcion = leerEntero();

        switch (opcion) {
            case 1:
                mostrarCatalogo();
                break;
            case 2:
                capturarDatos();
                break;
            case 3:
                mostrarReporte();
                break;
            case 4:
                simularPresupuesto();
                break;
            case 5:
                mostrarResumen();
                break;
            case 6:
                mostrarEstadisticas();
                break;
            case 7:
                printf("\nSaliendo del programa\n");
                break;
            default:
                printf("\nOpcion no valida\n");
        }

    } while (opcion != 7);

    return 0;
}

void mostrarMenu(void) {
    printf("\n  MENU \n");
    printf("1. Ver las 10 calles\n");
    printf("2. Registrar datos de las calles\n");
    printf("3. Ver cuales calles tienen mayor prioridad\n");
    printf("4. Ver como se repartiria el presupuesto\n");
    printf("5. Ver resumen de las reparaciones\n");
    printf("6. Ver estadisticas\n");
    printf("7. Salir\n");
    printf("Elige una opcion: ");
}

void mostrarCatalogo(void) {
    int i;

    printf("\n");
    printf(" CATALOGO DE CALLES\n");
    printf("\n");

    for (i = 0; i < MAX_CALLES; i++) {
        printf("%2d. %-22s Col. %s\n", i + 1, nombreCalle[i], colonia[i]);
    }
}

void mostrarCriterios(void) {
    printf("\nCOMO CALIFICAR LAS CALLES\n");
    printf("\nNivel de deterioro:\n");
    printf("  1-2   Pavimento en buen estado, con algunos baches chicos\n");
    printf("  3-4   Varios baches medianos y pavimento desgastado\n");
    printf("  5-6   Baches grandes y frecuentes, con parches mal hechos\n");
    printf("  7-8   Hay partes muy dañadas, coladeras rotas o hundidas\n");
    printf("  9-10  Casi no se puede circular y hay riesgo de daños o accidentes\n");

    printf("\nDanos o accidentes que ha habido:\n");
    printf("  1-2   No se conocen incidentes\n");
    printf("  3-4   Uno o dos problemas pequeños\n");
    printf("  5-6   Varios problemas pequeños o uno más serio\n");
    printf("  7-8   Ha habido varios incidentes o algun choque\n");
    printf("  9-10  Accidentes graves o con personas lesionadas\n");
}

void capturarDatos(void) {
    int i;
    int det, danos, dias;

    printf("\nREGISTRO DE LAS CALLES\n");
    printf("Aqui vas a poner los datos de cada una de las 10 calles.\n");

    mostrarCriterios();

    for (i = 0; i < MAX_CALLES; i++) {
        printf("\nCalle %d de %d: %s Col. %s\n",
               i + 1, MAX_CALLES, nombreCalle[i], colonia[i]);

        printf("  Nivel de deterioro (1 a 10): ");
        det = leerEntero();

        while (det < 1 || det > 10) {
            printf("  Ese valor no sirve, pon uno entre 1 y 10: ");
            det = leerEntero();
        }

        printf("  Danos y accidentes observados (1 a 10): ");
        danos = leerEntero();

        while (danos < 1 || danos > 10) {
            printf("  Pon un valor entre 1 y 10: ");
            danos = leerEntero();
        }

        printf("  Dias que lleva esperando reparacion (0 a 365): ");
        dias = leerEntero();

        while (dias < 0 || dias > 365) {
            printf("  Pon un numero de dias entre 0 y 365: ");
            dias = leerEntero();
        }

        deterioro[i] = det;
        danosObservados[i] = danos;
        diasEspera[i] = dias;
    }

    datosCapturados = 1;
    simulacionHecha = 0;

    printf("\nDatos de inspeccion capturados correctamente para las 10 calles.\n");
}

int nivelPorDias(int dias) {
    if (dias <= 15) {
        return 1;
    } else if (dias <= 30) {
        return 3;
    } else if (dias <= 60) {
        return 5;
    } else if (dias <= 120) {
        return 7;
    } else if (dias <= 200) {
        return 9;
    } else {
        return 10;
    }
}

float calcularPrioridad(int det, int danos, int nivel) {
    return det * 3 + danos * 2 + nivel * 3;
}

int calcularCosto(int det, int danos) {
    return det * 1000 + danos * 200;
}

void intercambiarCalles(int i, int j) {
    char nombreTemp[40], coloniaTemp[40];
    int detTemp, danosTemp, diasTemp, costoTemp, reparadaTemp;
    float prioridadTemp;
    int k;

    for (k = 0; k < 40; k++) {
        nombreTemp[k] = nombreCalle[i][k];
        nombreCalle[i][k] = nombreCalle[j][k];
        nombreCalle[j][k] = nombreTemp[k];
    }

    for (k = 0; k < 40; k++) {
        coloniaTemp[k] = colonia[i][k];
        colonia[i][k] = colonia[j][k];
        colonia[j][k] = coloniaTemp[k];
    }

    detTemp = deterioro[i];
    deterioro[i] = deterioro[j];
    deterioro[j] = detTemp;

    danosTemp = danosObservados[i];
    danosObservados[i] = danosObservados[j];
    danosObservados[j] = danosTemp;

    diasTemp = diasEspera[i];
    diasEspera[i] = diasEspera[j];
    diasEspera[j] = diasTemp;

    costoTemp = costo[i];
    costo[i] = costo[j];
    costo[j] = costoTemp;

    reparadaTemp = reparada[i];
    reparada[i] = reparada[j];
    reparada[j] = reparadaTemp;

    prioridadTemp = prioridad[i];
    prioridad[i] = prioridad[j];
    prioridad[j] = prioridadTemp;
}

void ordenarPorPrioridad(void) {
    int i, j;

    for (i = 0; i < MAX_CALLES - 1; i++) {
        for (j = 0; j < MAX_CALLES - 1 - i; j++) {
            if (prioridad[j] < prioridad[j + 1]) {
                intercambiarCalles(j, j + 1);
            }
        }
    }
}

void actualizarPrioridades(void) {
    int i;
    int nivel;

    for (i = 0; i < MAX_CALLES; i++) {
        nivel = nivelPorDias(diasEspera[i]);
        prioridad[i] = calcularPrioridad(deterioro[i], danosObservados[i], nivel);
        costo[i] = calcularCosto(deterioro[i], danosObservados[i]);
    }

    ordenarPorPrioridad();
}

void mostrarBarraPrioridad(float p) {
    int i;
    int barras;

    barras = (int) (p / 4);

    if (barras > 20) {
        barras = 20;
    }

    printf("[");

    for (i = 0; i < 20; i++) {
        if (i < barras) {
            printf("#");
        } else {
            printf(".");
        }
    }

    printf("]");
}

void mostrarRazon(int det, int danos, int dias) {
    if (dias >= 120) {
        printf("Ya lleva muchos dias esperando que la reparen\n");
    } else if (dias >= 60) {
        printf("Lleva varios dias esperando reparacion\n");
    } else if (det >= 7) {
        printf("La calle esta muy dañada\n");
    } else if (danos >= 6) {
        printf("Ha habido varios daños o accidentes por esta calle\n");
    } else {
        printf("La calle tiene daños y riesgos, pero no tan graves\n");
    }
}

void mostrarReporte(void) {
    int i;

    if (!datosCapturados) {
        printf("\nPrimero captura los datos de inspeccion (opcion 2)\n");
        return;
    }

    actualizarPrioridades();

    printf("\n");
    printf(" CALLES ORDENADAS DE MAYOR A MENOR PRIORIDAD\n");
    printf("\n");

    for (i = 0; i < MAX_CALLES; i++) {
        printf("\n%d. %s Col. %s\n", i + 1, nombreCalle[i], colonia[i]);
        printf("   Prioridad: %.0f  ", prioridad[i]);

        mostrarBarraPrioridad(prioridad[i]);

        if (prioridad[i] >= 55) {
            printf("  MUY URGENTE\n");
        } else if (prioridad[i] >= 40) {
            printf("  URGENTE\n");
        } else if (prioridad[i] >= 25) {
            printf("  MEDIA\n");
        } else {
            printf("  BAJA\n");
        }

        printf("   Razon: ");
        mostrarRazon(deterioro[i], danosObservados[i], diasEspera[i]);
    }
}

void simularPresupuesto(void) {
    int i;

    if (!datosCapturados) {
        printf("\nPrimero captura los datos de inspeccion (opcion 2)\n");
        return;
    }

    actualizarPrioridades();

    printf("\nCuanto dinero hay disponible este mes? sin comas: ");
    presupuestoTotal = leerEntero();

    while (presupuestoTotal < 0) {
        printf("El presupuesto no puede ser negativo, pon otro numero: ");
        presupuestoTotal = leerEntero();
    }

    presupuestoRestante = presupuestoTotal;
    gastoTotal = 0;

    printf("\nREPARACIONES CON EL PRESUPUESTO DISPONIBLE\n\n");

    for (i = 0; i < MAX_CALLES; i++) {
        if (presupuestoRestante >= costo[i]) {
            reparada[i] = 1;
            presupuestoRestante = presupuestoRestante - costo[i];
            gastoTotal = gastoTotal + costo[i];

            printf("%s Col. %s - REPARADA - costo $%d\n",
                   nombreCalle[i], colonia[i], costo[i]);
        } else {
            reparada[i] = 0;

            printf("%s Col. %s - PENDIENTE - no alcanza el dinero disponible (costo $%d)\n",
                   nombreCalle[i], colonia[i], costo[i]);
        }
    }

    simulacionHecha = 1;

    printf("\nDinero gastado: $%d de $%d\n", gastoTotal, presupuestoTotal);
}

void mostrarResumen(void) {
    int i;
    int totalReparadas = 0;
    int totalPendientes = 0;

    if (!simulacionHecha) {
        printf("\nPrimero corre la opcion 4 para simular el reparto del presupuesto\n");
        return;
    }

    for (i = 0; i < MAX_CALLES; i++) {
        if (reparada[i] == 1) {
            totalReparadas++;
        } else {
            totalPendientes++;
        }
    }

    printf("\n");
    printf(" RESUMEN FINAL\n");
    printf("\n");

    printf("\nReparadas:  [");

    for (i = 0; i < MAX_CALLES; i++) {
        if (reparada[i] == 1) {
            printf("#");
        } else {
            printf(".");
        }
    }

    printf("]  %d de %d\n", totalReparadas, MAX_CALLES);

    printf("\nDinero total disponible: $%d\n", presupuestoTotal);
    printf("Dinero gastado: $%d\n", gastoTotal);
    printf("Dinero que sobro: $%d\n", presupuestoRestante);

    if (totalPendientes > 0) {
        int contador = 1;

        printf("\nCalles que no se pudieron reparar porque no alcanzo el dinero:\n");
        printf("Estas calles quedaron pendientes porque no alcanzo el dinero, no porque tengan menos prioridad.\n");

        for (i = 0; i < MAX_CALLES; i++) {
            if (reparada[i] == 0) {
                printf("%d. %s Col. %s - Prioridad %.0f\n",
                       contador, nombreCalle[i], colonia[i], prioridad[i]);
                contador++;
            }
        }
    }
}

void mostrarEstadisticas(void) {
    int i;
    int sumaDeterioro = 0;
    int sumaDias = 0;
    int indiceMasDeterioro = 0;
    int indiceMasDias = 0;

    if (!datosCapturados) {
        printf("\nPrimero captura los datos de inspeccion (opcion 2)\n");
        return;
    }

    actualizarPrioridades();

    for (i = 0; i < MAX_CALLES; i++) {
        sumaDeterioro = sumaDeterioro + deterioro[i];
        sumaDias = sumaDias + diasEspera[i];

        if (deterioro[i] > deterioro[indiceMasDeterioro]) {
            indiceMasDeterioro = i;
        }

        if (diasEspera[i] > diasEspera[indiceMasDias]) {
            indiceMasDias = i;
        }
    }

    printf("\n");
    printf(" ESTADISTICAS GENERALES\n");
    printf("\n");

    printf("\nPromedio de deterioro en las calles: %.1f / 10\n",
           (float) sumaDeterioro / MAX_CALLES);

    printf("Promedio de dias de espera: %.1f dias\n",
           (float) sumaDias / MAX_CALLES);

    printf("Calle mas dañada: %s Col. %s - nivel %d\n",
           nombreCalle[indiceMasDeterioro], colonia[indiceMasDeterioro],
           deterioro[indiceMasDeterioro]);

    printf("Calle que lleva mas tiempo esperando: %s Col. %s - %d dias\n",
           nombreCalle[indiceMasDias], colonia[indiceMasDias],
           diasEspera[indiceMasDias]);

    printf("Calle que se debe reparar primero: %s Col. %s - %.0f puntos\n",
           nombreCalle[0], colonia[0], prioridad[0]);

    printf("Calle con menor urgencia: %s Col. %s - %.0f puntos\n",
           nombreCalle[MAX_CALLES - 1], colonia[MAX_CALLES - 1],
           prioridad[MAX_CALLES - 1]);
}