<template>
  <div class="constancia-page">

    <!-- FONDO DECORATIVO -->
    <div class="background-decoration decoration-one"></div>
    <div class="background-decoration decoration-two"></div>

    <!-- HEADER -->
    <header class="page-header">
      <div class="header-container">

        <router-link to="/" class="back-link">
          <span class="back-icon">←</span>
          Regresar al inicio
        </router-link>

        <div class="brand">
          <div class="brand-logo">AR</div>

          <div class="brand-info">
            <strong>ARGOS</strong>
            <span>CONGRESO</span>
          </div>
        </div>

      </div>
    </header>


    <!-- CONTENIDO -->
    <main class="main-content">

      <!-- PRESENTACION -->
      <section class="hero-section">

        <div class="hero-badge">
          <span class="badge-dot"></span>
          INSTITUTO TECNOLÓGICO DE ENSENADA
        </div>

        <h1>
          Consulta tu
          <span>constancia</span>
        </h1>

        <p class="hero-description">
          Consulta el estado de tu constancia de participación
          del Congreso ARGOS.
        </p>

      </section>


      <!-- TARJETA PRINCIPAL -->
      <section class="consultation-card">

        <div class="card-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <path d="M14 2v6h6"/>
            <circle cx="11.5" cy="14.5" r="2.5"/>
            <path d="m13.5 16.5 2 2"/>
          </svg>
        </div>

        <div class="card-heading">
          <h2>Consulta de documento</h2>

          <p>
            Ingresa tu folio de registro para consultar
            la disponibilidad de tu constancia.
          </p>
        </div>


        <!-- FORMULARIO -->
        <form @submit.prevent="consultarConstancia">

          <div class="form-group">

            <label for="folio">
              Folio de registro
            </label>

            <div
              class="input-wrapper"
              :class="{ 'input-error': errorInput }"
            >

              <span class="input-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="3" y="4" width="18" height="16" rx="2"/>
                  <path d="M7 8h.01M11 8h6M7 12h.01M11 12h6M7 16h.01M11 16h6"/>
                </svg>
              </span>

              <input
                id="folio"
                v-model="folio"
                type="text"
                inputmode="numeric"
                autocomplete="off"
                placeholder="Ingresa tu folio"
                maxlength="20"
                :disabled="loading"
                @input="validarFolio"
              />

              <button
                v-if="folio"
                type="button"
                class="clear-input"
                aria-label="Limpiar folio"
                @click="limpiarConsulta"
              >
                ×
              </button>

            </div>

            <small class="input-help">
              Escribe el folio numérico que recibiste al registrarte.
            </small>

            <small v-if="errorInput" class="error-message">
              Ingresa un folio válido utilizando solamente números.
            </small>

          </div>


          <button
            type="submit"
            class="search-button"
            :disabled="loading || !folio.trim()"
          >

            <span v-if="loading" class="spinner"></span>

            <template v-else>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="11" cy="11" r="7"/>
                <path d="m20 20-4-4"/>
              </svg>
            </template>

            {{ loading ? "Consultando..." : "Consultar constancia" }}

          </button>

        </form>


        <!-- RESULTADO: NO ENCONTRADO -->
        <div
          v-if="searched && !loading && resultType === 'not-found'"
          class="result-box result-error"
        >

          <div class="result-icon error-icon">
            !
          </div>

          <div class="result-content">
            <h3>No encontramos tu registro</h3>

            <p>
              Verifica que el folio ingresado sea correcto
              e intenta nuevamente.
            </p>
          </div>

        </div>


        <!-- RESULTADO: ERROR DE CONEXION -->
        <div
          v-if="searched && !loading && resultType === 'connection-error'"
          class="result-box result-error"
        >

          <div class="result-icon error-icon">
            !
          </div>

          <div class="result-content">
            <h3>No fue posible realizar la consulta</h3>

            <p>
              Ocurrió un problema al comunicarnos con el servidor.
              Intenta nuevamente más tarde.
            </p>
          </div>

        </div>


        <!-- RESULTADO: PENDIENTE -->
        <div
          v-if="searched && !loading && resultType === 'pending'"
          class="result-box result-pending"
        >

          <div class="result-divider"></div>

          <div class="result-status-icon pending-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="9"/>
              <path d="M12 7v5l3 2"/>
            </svg>
          </div>

          <span class="status-label pending-label">
            CONSTANCIA EN PROCESO
          </span>

          <h3>Tu constancia aún no está disponible</h3>

          <p>
            Tu registro fue localizado correctamente.
            La constancia estará disponible una vez que
            se complete la validación de participación.
          </p>

          <p
            v-if="constancia.detalle"
            class="pending-detail"
          >
            {{ constancia.detalle }}
          </p>

          <div class="notice-box">
            <span class="notice-icon">i</span>

            <span>
              Puedes volver a consultar más adelante
              para verificar si tu documento ya está disponible.
            </span>
          </div>

        </div>


        <!-- RESULTADO: DISPONIBLE -->
        <div
          v-if="searched && !loading && resultType === 'available'"
          class="result-box result-success"
        >

          <div class="result-divider success-divider"></div>

          <div class="result-status-icon success-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="29"
              height="29"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M20 6 9 17l-5-5"/>
            </svg>
          </div>

          <span class="status-label success-label">
            CONSTANCIA DISPONIBLE
          </span>

          <h3>¡Tu constancia está lista!</h3>

          <p>
            Tu documento de participación en el Congreso ARGOS
            se encuentra disponible para descargar.
          </p>


          <!-- DOCUMENTO -->
          <div class="document-card">

            <div class="document-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <path d="M14 2v6h6"/>
                <path d="M8 13h8M8 17h8"/>
              </svg>
            </div>

            <div class="document-info">
              <strong>Constancia de participación</strong>
              <span>Congreso ARGOS</span>
              <small>Documento oficial personalizado</small>
            </div>

            <div class="document-check">
              ✓
            </div>

          </div>


          <a
            v-if="constancia.urlConstancia"
            :href="urlDescarga"
            target="_blank"
            rel="noopener noreferrer"
            class="download-button"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <path d="m7 10 5 5 5-5"/>
              <path d="M12 15V3"/>
            </svg>

            Descargar constancia
          </a>

          <div
            v-else
            class="notice-box"
          >
            <span class="notice-icon">i</span>
            <span>
              Tu constancia está habilitada, pero el archivo
              todavía no está disponible para descarga.
              Contacta al área organizadora.
            </span>
          </div>

        </div>

      </section>


      <!-- INFORMACION INFERIOR -->
      <section class="help-section">

        <div class="help-icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="10"/>
            <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/>
            <path d="M12 17h.01"/>
          </svg>
        </div>

        <div>
          <strong>¿Necesitas ayuda?</strong>

          <p>
            Si tienes problemas para consultar tu constancia,
            comunícate con el equipo organizador del Congreso ARGOS.
          </p>
        </div>

      </section>

    </main>


    <!-- FOOTER -->
    <footer class="page-footer">

      <div class="footer-logo">
        <span>AR</span>
        ARGOS
      </div>

      <p>
        Congreso ARGOS · Instituto Tecnológico de Ensenada
      </p>

      <span class="footer-copy">
        © {{ new Date().getFullYear() }} Todos los derechos reservados.
      </span>

    </footer>

  </div>
</template>


<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { API_URL } from "../../config/api";

const route = useRoute();

// Ruta esperada: /constancia/:eventId
const EVENTO_ID = route.params.eventId;


// =====================================================
// ESTADOS
// =====================================================

const folio = ref("");
const loading = ref(false);
const searched = ref(false);
const errorInput = ref(false);

const resultType = ref("");

const constancia = ref({
  nombre: "",
  folio: "",
  constanciaDisponible: false,
  urlConstancia: null,
  detalle: ""
});

// =====================================================
// URL DE DESCARGA
// =====================================================

const urlDescarga = computed(() => {
  const url = constancia.value.urlConstancia;

  if (!url) return "";

  if (url.startsWith("http")) {
    return url;
  }

  return `${API_URL}${url.startsWith("/") ? "" : "/"}${url}`;
});

// =====================================================
// VALIDAR FOLIO
// =====================================================

function validarFolio() {
  // Permitir solamente numeros.
  folio.value = folio.value.replace(/\D/g, "");

  errorInput.value = false;
}

// =====================================================
// LIMPIAR CONSULTA
// =====================================================

function limpiarConsulta() {
  folio.value = "";
  searched.value = false;
  resultType.value = "";
  errorInput.value = false;

  constancia.value = {
    nombre: "",
    folio: "",
    constanciaDisponible: false,
    urlConstancia: null,
    detalle: ""
  };
}

// =====================================================
// MOTIVO POR EL QUE AUN NO ESTA DISPONIBLE
// =====================================================

function armarDetalle(data) {
  const partes = [];

  if (data.asistencias < data.asistenciasRequeridas) {
    partes.push(
      `Llevas ${data.asistencias} de ${data.asistenciasRequeridas} asistencias requeridas.`
    );
  }

  if (data.requierePago && !data.pagoConfirmado) {
    partes.push("Tu pago aún no está confirmado.");
  }

  return partes.join(" ");
}

// =====================================================
// CONSULTAR CONSTANCIA
// =====================================================
// GET /eventos/:id/inscripciones/constancia/:folio/estado
//   -> { cumple, asistencias, asistenciasRequeridas, requierePago,
//        pagoConfirmado, generada }
// La descarga es GET /eventos/:id/inscripciones/constancia/:folio
// (genera el PDF en el servidor; solo funciona si cumple los requisitos).

async function consultarConstancia() {

  validarFolio();

  if (!folio.value.trim()) {
    errorInput.value = true;
    return;
  }

  loading.value = true;
  searched.value = false;
  resultType.value = "";

  if (!API_URL || !EVENTO_ID) {
    console.error(
      "Falta configurar API_URL o no se recibio el ID del evento."
    );

    resultType.value = "connection-error";
    searched.value = true;
    loading.value = false;
    return;
  }

  constancia.value = {
    nombre: "",
    folio: "",
    constanciaDisponible: false,
    urlConstancia: null,
    detalle: ""
  };

  try {

    const base =
      `${API_URL}/eventos/${EVENTO_ID}/inscripciones/constancia/${encodeURIComponent(folio.value)}`;

    const response = await fetch(
      `${base}/estado`,
      {
        method: "GET",
        headers: {
          "Accept": "application/json"
        }
      }
    );

    if (response.status === 404) {
      resultType.value = "not-found";
      searched.value = true;
      return;
    }

    if (!response.ok) {
      throw new Error("No se pudo consultar la constancia.");
    }

    const data = await response.json();

    const disponible = data.cumple === true;

    constancia.value = {
      nombre: "",
      folio: folio.value,
      constanciaDisponible: disponible,
      urlConstancia: disponible ? base : null,
      detalle: disponible ? "" : armarDetalle(data)
    };

    resultType.value = disponible ? "available" : "pending";

    searched.value = true;

  } catch (error) {

    console.error("Error al consultar constancia:", error);

    resultType.value = "connection-error";
    searched.value = true;

  } finally {

    loading.value = false;

  }

}

// Si llega desde el QR de la constancia (?folio=12345), consulta automáticamente.
onMounted(() => {
  const folioQr = String(route.query.folio ?? "").trim();
  if (/^\d+$/.test(folioQr)) {
    folio.value = folioQr;
    consultarConstancia();
  }
});
</script>


<style scoped>


/* =========================================
   DISEÑO GENERAL
========================================= */

.constancia-page {
  --navy: #0b1d3a;
  --navy-light: #153969;
  --blue: #1764a5;
  --blue-light: #eaf4ff;
  --gold: #d5ad55;
  --gold-light: #fff5dc;
  --text: #172b49;
  --muted: #64748b;

  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;

  background:
    radial-gradient(ellipse at 5% 25%, rgba(70, 151, 235, .17), transparent 35%),
    radial-gradient(ellipse at 95% 65%, rgba(218, 177, 89, .15), transparent 32%),
    linear-gradient(135deg, #f8fbff 0%, #edf4fc 48%, #f8faff 100%);

  color: var(--text);
  font-family: 'Inter', 'Segoe UI', sans-serif;
}

/* Decoraciones del fondo */

.background-decoration {
  position: absolute;
  pointer-events: none;
  z-index: 0;
  border-radius: 50%;
  filter: blur(2px);
}

.decoration-one {
  width: 420px;
  height: 420px;
  top: 220px;
  left: -270px;
  background: radial-gradient(circle, rgba(47, 133, 216, .12), transparent 70%);
}

.decoration-two {
  width: 500px;
  height: 500px;
  right: -300px;
  bottom: 100px;
  background: radial-gradient(circle, rgba(213, 173, 85, .13), transparent 70%);
}

/* =========================================
   HEADER
========================================= */

.page-header {
  position: relative;
  z-index: 2;
  width: 100%;
  background: linear-gradient(110deg, #081a35 0%, #102c53 55%, #174777 100%);
  border-bottom: 3px solid var(--gold);
  box-shadow: 0 8px 28px rgba(8, 26, 53, .20);
}

.header-container {
  width: min(1200px, 92%);
  min-height: 88px;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #dce9f8;
  text-decoration: none;
  font-size: 13px;
  font-weight: 650;
  transition: .25s ease;
}

.back-link:hover {
  color: #ffffff;
  transform: translateX(-4px);
}

.back-icon {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255,255,255,.20);
  border-radius: 10px;
  background: rgba(255,255,255,.08);
  font-size: 19px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 13px;
}

.brand-logo {
  width: 49px;
  height: 49px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: linear-gradient(145deg, #ffe5a0, #c69a3e);
  color: #10294d;
  font-size: 21px;
  font-weight: 950;
  box-shadow: 0 5px 18px rgba(213,173,85,.25);
}

.brand-info strong {
  display: block;
  color: white;
  font-size: 19px;
  font-weight: 850;
  letter-spacing: 2px;
}

.brand-info span {
  display: block;
  margin-top: 3px;
  color: #d8e5f5;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 3px;
}

/* =========================================
   CONTENIDO PRINCIPAL
========================================= */

.main-content {
  position: relative;
  z-index: 1;
  width: min(100%, 1050px);
  margin: 0 auto;
  padding: 68px 24px 65px;
}

/* =========================================
   PRESENTACION
========================================= */

.hero-section {
  max-width: 720px;
  margin: 0 auto 38px;
  text-align: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 10px 19px;
  border: 1px solid #c5dcf5;
  border-radius: 50px;
  background: rgba(255,255,255,.78);
  color: #17558b;
  box-shadow: 0 5px 18px rgba(36, 100, 160, .08);
  font-size: 10px;
  font-weight: 850;
  letter-spacing: 1.6px;
}

.badge-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #d4a63f;
  box-shadow: 0 0 0 4px rgba(212,166,63,.16);
}

.hero-section h1 {
  margin: 24px 0 15px;
  color: var(--navy);
  font-size: clamp(38px, 6vw, 57px);
  font-weight: 900;
  line-height: 1.08;
  letter-spacing: -2px;
}

.hero-section h1 span {
  display: block;
  background: linear-gradient(100deg, #16477d, #2382c9 55%, #b88b36);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-description {
  max-width: 590px;
  margin: 0 auto;
  color: #5e718b;
  font-size: 15px;
  line-height: 1.9;
}

/* =========================================
   TARJETA DE CONSULTA
========================================= */

.consultation-card {
  position: relative;
  width: min(100%, 590px);
  margin: 0 auto;
  padding: 39px 43px 42px;
  overflow: hidden;

  border: 1px solid rgba(255,255,255,.95);
  border-radius: 25px;

  background: rgba(255,255,255,.94);

  box-shadow:
    0 25px 65px rgba(24, 57, 99, .12),
    0 5px 18px rgba(24, 57, 99, .05),
    inset 0 1px 0 white;

  backdrop-filter: blur(15px);
}

.consultation-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 5px;
  background: linear-gradient(
    90deg,
    #0c2547,
    #267fc0,
    #d7ae59,
    #267fc0,
    #0c2547
  );
}

.consultation-card::after {
  content: "";
  position: absolute;
  top: -110px;
  right: -110px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(48,132,202,.08), transparent 70%);
  pointer-events: none;
}

.card-icon {
  width: 67px;
  height: 67px;
  margin: 0 auto 19px;
  display: grid;
  place-items: center;
  border-radius: 20px;

  background: linear-gradient(145deg, #edf6ff, #dcecff);
  border: 1px solid #d4e6f9;
  color: #1b5c96;

  box-shadow:
    0 8px 20px rgba(30, 91, 148, .10),
    inset 0 1px 0 white;
}

.card-icon svg {
  width: 30px;
  height: 30px;
}

.card-heading {
  text-align: center;
  margin-bottom: 29px;
}

.card-heading h2 {
  margin: 0 0 10px;
  color: var(--navy);
  font-size: 23px;
  font-weight: 850;
  letter-spacing: -.5px;
}

.card-heading p {
  max-width: 390px;
  margin: auto;
  color: #718198;
  font-size: 13px;
  line-height: 1.8;
}

/* =========================================
   FORMULARIO
========================================= */

.form-group {
  margin-bottom: 21px;
}

.form-group label {
  display: block;
  margin-bottom: 10px;
  color: #263c5b;
  font-size: 13px;
  font-weight: 800;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 57px;
  border: 1.5px solid #dce5f0;
  border-radius: 13px;
  background: #f9fbfe;
  transition: .25s ease;
}

.input-wrapper:focus-within {
  border-color: #3483bd;
  background: #ffffff;
  box-shadow: 0 0 0 4px rgba(52,131,189,.12);
}

.input-icon {
  width: 53px;
  min-width: 53px;
  height: 55px;
  display: grid;
  place-items: center;
  color: #3476ad;
  border-right: 1px solid #e5edf6;
}

.input-wrapper input {
  flex: 1;
  width: 100%;
  min-width: 0;
  height: 54px;
  padding: 0 15px;
  border: none;
  outline: none;
  background: transparent;
  color: #183653;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 1px;
}

.input-wrapper input::placeholder {
  color: #a1afbf;
  font-weight: 450;
  letter-spacing: 0;
}

.input-wrapper input:disabled {
  cursor: not-allowed;
}

.clear-input {
  width: 35px;
  height: 35px;
  margin-right: 9px;
  border: none;
  border-radius: 9px;
  background: #eaf0f7;
  color: #65758b;
  font-size: 22px;
  cursor: pointer;
  transition: .2s ease;
}

.clear-input:hover {
  background: #dce8f5;
  color: #173c67;
}

.input-help {
  display: block;
  margin-top: 9px;
  color: #8a99ac;
  font-size: 11px;
  line-height: 1.6;
}

.input-error {
  border-color: #e36a6a !important;
  background: #fff7f7;
  box-shadow: 0 0 0 3px rgba(227,106,106,.10);
}

.error-message {
  display: block;
  margin-top: 7px;
  color: #c03939;
  font-size: 12px;
  font-weight: 650;
}

/* =========================================
   BOTON DE CONSULTA
========================================= */

.search-button {
  width: 100%;
  min-height: 55px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 11px;

  border: 1px solid #1b4f80;
  border-radius: 13px;

  background: linear-gradient(110deg, #102c50, #17619b 65%, #1e75ad);
  color: white;

  font-size: 14px;
  font-weight: 800;
  letter-spacing: .3px;

  cursor: pointer;

  box-shadow:
    0 8px 19px rgba(17, 65, 111, .22),
    inset 0 1px 0 rgba(255,255,255,.16);

  transition: transform .25s ease, box-shadow .25s ease, filter .25s ease;
}

.search-button:hover:not(:disabled) {
  transform: translateY(-3px);
  filter: brightness(1.12);
  box-shadow: 0 13px 25px rgba(17,65,111,.28);
}

.search-button:active:not(:disabled) {
  transform: translateY(-1px);
}

.search-button:disabled {
  opacity: .58;
  cursor: not-allowed;
  box-shadow: none;
}

.search-button svg {
  flex-shrink: 0;
}

/* =========================================
   SPINNER
========================================= */

.spinner {
  width: 19px;
  height: 19px;
  border: 2px solid rgba(255,255,255,.35);
  border-top-color: white;
  border-radius: 50%;
  animation: girar .7s linear infinite;
}

@keyframes girar {
  to {
    transform: rotate(360deg);
  }
}

/* =========================================
   RESULTADOS
========================================= */

.result-box {
  position: relative;
  margin-top: 27px;
  padding: 26px 23px;
  border-radius: 18px;
  text-align: center;
  animation: aparecer .4s ease both;
}

.result-divider {
  width: 48px;
  height: 3px;
  margin: -26px auto 25px;
  border-radius: 10px;
  background: #e2bd65;
}

.result-content h3,
.result-box h3 {
  margin: 10px 0 9px;
  font-size: 17px;
  font-weight: 850;
  letter-spacing: -.3px;
}

.result-content p,
.result-box > p {
  margin: 0;
  font-size: 13px;
  line-height: 1.8;
}

.result-icon,
.result-status-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 13px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  font-size: 22px;
  font-weight: 900;
}

.status-label {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 14px;
  border-radius: 50px;
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 1.1px;
}

/* =========================================
   NO ENCONTRADO Y ERROR
========================================= */

.result-error {
  background: linear-gradient(145deg, #fffafa, #fff1f1);
  border: 1px solid #f2caca;
  color: #8d3030;
  box-shadow: 0 8px 22px rgba(180, 55, 55, .06);
}

.error-icon {
  background: #ffe2e2;
  color: #bd4141;
  box-shadow: inset 0 0 0 1px #f6cccc;
}

.result-error h3 {
  color: #922f2f;
}

.result-error p {
  color: #986060;
}

/* =========================================
   ESTADO PENDIENTE
========================================= */

.result-pending {
  background:
    radial-gradient(circle at 100% 0%, rgba(246,197,93,.18), transparent 38%),
    linear-gradient(145deg, #fffdf7, #fff5df);

  border: 1px solid #efd69a;
  color: #76551a;

  box-shadow:
    0 10px 28px rgba(177, 132, 38, .09),
    inset 0 1px 0 white;
}

.pending-icon {
  width: 55px;
  height: 55px;
  background: linear-gradient(145deg, #fff0c8, #f9d982);
  color: #986c18;
  box-shadow: 0 5px 15px rgba(190,143,45,.14);
}

.pending-label {
  color: #805912;
  background: #ffebba;
  border: 1px solid #f2d48d;
}

.result-pending h3 {
  color: #674914;
  margin-top: 15px;
}

.result-pending > p {
  color: #8a7048;
}

/* Motivo por el que aun no esta disponible (asistencias / pago) */
.result-pending > p.pending-detail {
  margin-top: 12px;
  color: #674914;
  font-weight: 800;
}

/* =========================================
   AVISO INFORMATIVO
========================================= */

.notice-box {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-top: 19px;
  padding: 14px 15px;
  border-radius: 12px;
  background: rgba(255,255,255,.72);
  border: 1px solid rgba(221,187,113,.42);
  color: #80652f;
  text-align: left;
  font-size: 11px;
  line-height: 1.7;
}

.notice-icon {
  width: 23px;
  height: 23px;
  min-width: 23px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #e9c66f;
  color: #674914;
  font-size: 13px;
  font-weight: 900;
}

/* =========================================
   ESTADO DISPONIBLE
========================================= */

.result-success {
  background:
    radial-gradient(circle at 100% 0%, rgba(71,193,130,.15), transparent 38%),
    linear-gradient(145deg, #f8fffb, #e9f9ef);

  border: 1px solid #b6e4c8;
  color: #17633c;

  box-shadow:
    0 10px 28px rgba(34, 132, 79, .09),
    inset 0 1px 0 white;
}

.success-divider {
  background: linear-gradient(90deg, #1d9b5a, #8ed8a9);
}

.success-icon {
  width: 57px;
  height: 57px;
  background: linear-gradient(145deg, #d4f6df, #a8e9bd);
  color: #16804a;
  box-shadow: 0 5px 16px rgba(35,146,82,.15);
}

.success-label {
  color: #12633b;
  background: #d8f5e2;
  border: 1px solid #b8e7c9;
}

.result-success h3 {
  color: #145c38;
  margin-top: 15px;
}

.result-success > p {
  color: #56836a;
}

/* =========================================
   DOCUMENTO
========================================= */

.document-card {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-top: 23px;
  padding: 18px;
  border: 1px solid #d8e9de;
  border-radius: 15px;
  background: rgba(255,255,255,.88);
  text-align: left;
  box-shadow: 0 6px 18px rgba(31,105,62,.05);
}

.document-icon {
  width: 53px;
  height: 59px;
  min-width: 53px;
  display: grid;
  place-items: center;
  border-radius: 11px;
  background: linear-gradient(145deg, #e9f3ff, #d7eaff);
  color: #205b91;
}

.document-info {
  flex: 1;
  min-width: 0;
}

.document-info strong {
  display: block;
  color: #244b38;
  font-size: 12px;
  font-weight: 850;
}

.document-info span {
  display: block;
  margin-top: 5px;
  color: #597764;
  font-size: 11px;
}

.document-info small {
  display: block;
  margin-top: 5px;
  color: #8ba294;
  font-size: 10px;
}

.document-check {
  width: 29px;
  height: 29px;
  min-width: 29px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #d8f5e2;
  color: #16804a;
  font-size: 17px;
  font-weight: 900;
}

/* =========================================
   BOTON DESCARGAR
========================================= */

.download-button {
  width: 100%;
  min-height: 53px;
  margin-top: 17px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  border-radius: 12px;
  background: linear-gradient(110deg, #137342, #19975a);
  border: 1px solid #16834d;

  color: white;
  text-decoration: none;
  font-size: 13px;
  font-weight: 850;

  box-shadow: 0 7px 17px rgba(20,128,70,.18);
  transition: .25s ease;
}

.download-button:hover {
  transform: translateY(-3px);
  background: linear-gradient(110deg, #105e35, #147e49);
  box-shadow: 0 12px 23px rgba(20,128,70,.25);
}

/* =========================================
   SECCION DE AYUDA
========================================= */

.help-section {
  width: min(100%, 590px);
  margin: 29px auto 0;
  padding: 19px 22px;

  display: flex;
  align-items: center;
  gap: 15px;

  border: 1px solid rgba(199,217,239,.9);
  border-radius: 15px;
  background: rgba(255,255,255,.72);

  box-shadow: 0 6px 20px rgba(26,61,103,.04);
}

.help-icon {
  width: 43px;
  height: 43px;
  min-width: 43px;
  display: grid;
  place-items: center;
  border-radius: 13px;
  background: #e5f1ff;
  color: #23649b;
}

.help-section strong {
  display: block;
  color: #203b5d;
  font-size: 12px;
  font-weight: 850;
}

.help-section p {
  margin: 5px 0 0;
  color: #75859a;
  font-size: 11px;
  line-height: 1.7;
}

/* =========================================
   FOOTER
========================================= */

.page-footer {
  position: relative;
  z-index: 1;
  width: 100%;
  margin-top: auto;
  padding: 27px 20px 24px;

  background: linear-gradient(110deg, #081a35, #102e54 65%, #174777);
  border-top: 3px solid var(--gold);

  color: #c8d7e9;
  text-align: center;
}

.footer-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  margin-bottom: 10px;
  color: white;
  font-size: 16px;
  font-weight: 900;
  letter-spacing: 1.5px;
}

.footer-logo span {
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  border-radius: 9px;
  background: linear-gradient(145deg, #ffe5a0, #c69a3e);
  color: #10294d;
  font-size: 13px;
  letter-spacing: 0;
}

.page-footer p {
  margin: 0 0 7px;
  color: #d8e5f5;
  font-size: 11px;
}

.footer-copy {
  color: #8fa6c2;
  font-size: 10px;
}

/* =========================================
   ANIMACIONES
========================================= */

@keyframes aparecer {
  from {
    opacity: 0;
    transform: translateY(12px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* =========================================
   RESPONSIVE
========================================= */

@media (max-width: 650px) {
  .header-container {
    width: 90%;
    min-height: 76px;
  }

  .back-link {
    font-size: 11px;
    gap: 7px;
  }

  .back-icon {
    width: 30px;
    height: 30px;
  }

  .brand-logo {
    width: 41px;
    height: 41px;
    font-size: 17px;
  }

  .brand-info strong {
    font-size: 15px;
  }

  .brand-info span {
    font-size: 9px;
    letter-spacing: 2px;
  }

  .main-content {
    padding: 48px 16px 45px;
  }

  .hero-section {
    margin-bottom: 28px;
  }

  .hero-badge {
    padding: 9px 13px;
    font-size: 9px;
    letter-spacing: 1px;
  }

  .hero-section h1 {
    font-size: 39px;
    letter-spacing: -1.4px;
  }

  .hero-description {
    font-size: 13px;
  }

  .consultation-card {
    padding: 31px 22px;
    border-radius: 20px;
  }

  .card-heading h2 {
    font-size: 20px;
  }

  .card-heading p {
    font-size: 12px;
  }

  .result-box {
    padding: 23px 16px;
  }

  .document-card {
    gap: 10px;
    padding: 13px;
  }

  .document-info strong {
    font-size: 11px;
  }

  .help-section {
    padding: 16px;
  }
}

@media (max-width: 380px) {
  .back-link {
    font-size: 10px;
  }

  .brand {
    gap: 7px;
  }

  .brand-logo {
    width: 36px;
    height: 36px;
  }

  .brand-info strong {
    font-size: 13px;
  }

  .consultation-card {
    padding: 27px 16px;
  }

  .hero-section h1 {
    font-size: 34px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .constancia-page *,
  .constancia-page *::before,
  .constancia-page *::after {
    animation-duration: .01ms !important;
    transition-duration: .01ms !important;
  }

}


</style>