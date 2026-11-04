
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
import { ref, computed } from "vue";
import { useRoute } from "vue-router";
import { API_URL } from "../../config/api";

const route = useRoute();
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
  urlConstancia: null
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
    urlConstancia: null
  };
}

// =====================================================
// CONSULTAR CONSTANCIA
// =====================================================

async function consultarConstancia() {

  validarFolio();

  if (!folio.value.trim()) {
    errorInput.value = true;
    return;
  }

  if (!API_URL || !EVENTO_ID) {
    console.error(
      "Falta configurar API_URL o no se recibio el ID del evento."
    );

    resultType.value = "connection-error";
    searched.value = true;
    return;
  }

  loading.value = true;
  searched.value = false;
  resultType.value = "";

  constancia.value = {
    nombre: "",
    folio: "",
    constanciaDisponible: false,
    urlConstancia: null
  };

  try {

    // Endpoint propuesto para que el backend consulte por folio.
    const response = await fetch(
      `${API_URL}/eventos/${EVENTO_ID}/constancias/consulta/${encodeURIComponent(folio.value)}`,
      {
        method: "GET",
        headers: {
          "Accept": "application/json"
        }
      }
    );

    // Participante no encontrado.
    if (response.status === 404) {
      resultType.value = "not-found";
      searched.value = true;
      return;
    }

    if (!response.ok) {
      throw new Error("No se pudo consultar la constancia.");
    }

    const data = await response.json();

    // Guardar los datos recibidos.
    constancia.value = {
      nombre: data.nombre || "",
      folio: data.folio || folio.value,
      constanciaDisponible: data.constanciaDisponible === true,
      urlConstancia: data.urlConstancia || null
    };

    // No mostrar asistencias ni reglas internas.
    if (constancia.value.constanciaDisponible) {
      resultType.value = "available";
    } else {
      resultType.value = "pending";
    }

    searched.value = true;

  } catch (error) {

    console.error("Error al consultar constancia:", error);

    resultType.value = "connection-error";
    searched.value = true;

  } finally {

    loading.value = false;

  }

}
</script>


<style scoped>

/* =====================================================
   GENERAL
===================================================== */

* {
  box-sizing: border-box;
}

.constancia-page {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: #f5f7fb;
  color: #172b45;
  font-family: inherit;
  display: flex;
  flex-direction: column;
}

.background-decoration {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}

.decoration-one {
  width: 420px;
  height: 420px;
  background: rgba(37, 99, 235, 0.035);
  top: 120px;
  left: -230px;
}

.decoration-two {
  width: 360px;
  height: 360px;
  background: rgba(37, 99, 235, 0.035);
  bottom: 40px;
  right: -200px;
}


/* =====================================================
   HEADER
===================================================== */

.page-header {
  position: relative;
  z-index: 2;
  background: #ffffff;
  border-bottom: 1px solid #e8edf4;
}

.header-container {
  max-width: 1180px;
  margin: auto;
  min-height: 82px;
  padding: 0 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.back-link {
  text-decoration: none;
  color: #64748b;
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: color .2s;
}

.back-link:hover {
  color: #174a83;
}

.back-icon {
  font-size: 22px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 11px;
}

.brand-logo {
  width: 43px;
  height: 43px;
  background: #174a83;
  border-radius: 12px;
  color: #ffffff;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: 800;
  font-size: 17px;
  box-shadow: 0 4px 12px rgba(23, 74, 131, .18);
}

.brand-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.brand-info strong {
  font-size: 16px;
  color: #17385f;
  letter-spacing: 1px;
}

.brand-info span {
  font-size: 9px;
  color: #8190a5;
  letter-spacing: 1.3px;
  font-weight: 700;
}


/* =====================================================
   CONTENIDO
===================================================== */

.main-content {
  width: 100%;
  max-width: 850px;
  margin: 0 auto;
  padding: 68px 24px 55px;
  position: relative;
  z-index: 1;
  flex: 1;
}


/* =====================================================
   HERO
===================================================== */

.hero-section {
  text-align: center;
  margin-bottom: 38px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: #41658d;
  background: #eaf1f9;
  border: 1px solid #dce7f3;
  padding: 9px 15px;
  border-radius: 30px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1px;
}

.badge-dot {
  width: 7px;
  height: 7px;
  background: #2e75b9;
  border-radius: 50%;
}

.hero-section h1 {
  font-size: clamp(32px, 5vw, 45px);
  line-height: 1.15;
  letter-spacing: -1.5px;
  margin: 23px 0 13px;
  color: #17385f;
  font-weight: 800;
}

.hero-section h1 span {
  color: #2869aa;
}

.hero-description {
  color: #748196;
  font-size: 15px;
  line-height: 1.7;
  max-width: 540px;
  margin: auto;
}


/* =====================================================
   TARJETA
===================================================== */

.consultation-card {
  max-width: 590px;
  margin: auto;
  background: #ffffff;
  border: 1px solid #e6ebf2;
  border-radius: 20px;
  padding: 36px 39px;
  box-shadow: 0 15px 45px rgba(25, 50, 80, .065);
}

.card-icon {
  width: 57px;
  height: 57px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #edf4fc;
  color: #245e9d;
  border-radius: 16px;
  margin-bottom: 21px;
}

.card-heading h2 {
  font-size: 21px;
  margin: 0 0 9px;
  color: #1b3554;
  font-weight: 750;
}

.card-heading p {
  font-size: 13px;
  color: #7a8799;
  line-height: 1.7;
  margin: 0 0 28px;
}


/* =====================================================
   FORMULARIO
===================================================== */

.form-group {
  margin-bottom: 22px;
}

.form-group label {
  display: block;
  color: #33465e;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 10px;
}

.input-wrapper {
  display: flex;
  align-items: center;
  height: 54px;
  border: 1px solid #dce3ec;
  border-radius: 11px;
  padding: 0 15px;
  background: #ffffff;
  transition: all .2s;
}

.input-wrapper:focus-within {
  border-color: #397bb8;
  box-shadow: 0 0 0 3px rgba(57, 123, 184, .10);
}

.input-wrapper.input-error {
  border-color: #dc5555;
}

.input-icon {
  display: flex;
  color: #8998aa;
  margin-right: 12px;
}

.input-wrapper input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: #263d58;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
}

.input-wrapper input::placeholder {
  color: #a5afbd;
  font-weight: 400;
}

.input-wrapper input:disabled {
  opacity: .6;
}

.clear-input {
  border: none;
  background: transparent;
  color: #8290a2;
  font-size: 23px;
  cursor: pointer;
}

.input-help {
  display: block;
  color: #929eae;
  font-size: 11px;
  margin-top: 9px;
}

.error-message {
  display: block;
  color: #d34b4b;
  font-size: 11px;
  margin-top: 8px;
}


/* =====================================================
   BOTON BUSCAR
===================================================== */

.search-button {
  width: 100%;
  height: 53px;
  border: none;
  border-radius: 11px;
  background: #174a83;
  color: #ffffff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 11px;
  cursor: pointer;
  transition: all .2s;
  box-shadow: 0 5px 14px rgba(23, 74, 131, .15);
}

.search-button:hover:not(:disabled) {
  background: #103a6b;
  transform: translateY(-1px);
  box-shadow: 0 8px 18px rgba(23, 74, 131, .20);
}

.search-button:disabled {
  opacity: .55;
  cursor: not-allowed;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255,255,255,.35);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin .7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}


/* =====================================================
   RESULTADOS
===================================================== */

.result-box {
  margin-top: 28px;
  padding: 26px 20px 5px;
  text-align: center;
  animation: appear .3s ease;
}

@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(8px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.result-divider {
  height: 1px;
  background: #e9edf2;
  margin-bottom: 27px;
}

.result-status-icon {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 15px;
}

.pending-icon {
  color: #b7791f;
  background: #fff5df;
}

.success-icon {
  color: #16845a;
  background: #e4f6ed;
}

.status-label {
  display: inline-block;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.1px;
  margin-bottom: 12px;
}

.pending-label {
  color: #b7791f;
}

.success-label {
  color: #16845a;
}

.result-box h3 {
  font-size: 19px;
  color: #203954;
  margin: 0 0 11px;
}

.result-box > p {
  color: #78869a;
  font-size: 13px;
  line-height: 1.75;
  max-width: 420px;
  margin: 0 auto 20px;
}

.result-pending {
  border-top: none;
}

.success-divider {
  background: #e4eee8;
}


/* =====================================================
   AVISOS
===================================================== */

.notice-box {
  display: flex;
  align-items: flex-start;
  text-align: left;
  gap: 11px;
  background: #f5f8fc;
  border: 1px solid #e5ebf3;
  border-radius: 10px;
  padding: 14px;
  color: #65768d;
  font-size: 12px;
  line-height: 1.6;
  margin-top: 19px;
}

.notice-icon {
  width: 19px;
  height: 19px;
  min-width: 19px;
  border-radius: 50%;
  background: #dce9f8;
  color: #245e9d;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 800;
}


/* =====================================================
   DOCUMENTO
===================================================== */

.document-card {
  display: flex;
  align-items: center;
  gap: 13px;
  text-align: left;
  padding: 17px;
  border: 1px solid #e1e8f0;
  border-radius: 13px;
  background: #fbfcfe;
  margin: 24px 0 17px;
}

.document-icon {
  width: 47px;
  height: 47px;
  min-width: 47px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #eaf2fb;
  color: #2869aa;
  border-radius: 11px;
}

.document-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
}

.document-info strong {
  color: #29425e;
  font-size: 13px;
}

.document-info span {
  color: #718096;
  font-size: 12px;
}

.document-info small {
  color: #9aa5b3;
  font-size: 10px;
}

.document-check {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #e3f5eb;
  color: #16845a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 800;
}

.download-button {
  width: 100%;
  min-height: 52px;
  background: #174a83;
  color: #ffffff;
  border-radius: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 700;
  transition: all .2s;
}

.download-button:hover {
  background: #103a6b;
  transform: translateY(-1px);
}


/* =====================================================
   ERROR
===================================================== */

.result-error {
  display: flex;
  align-items: flex-start;
  text-align: left;
  gap: 15px;
  padding: 22px 0 0;
  border-top: 1px solid #e9edf2;
}

.result-icon {
  width: 36px;
  height: 36px;
  min-width: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
}

.error-icon {
  background: #fff0f0;
  color: #d34b4b;
}

.result-content h3 {
  font-size: 15px;
  margin: 1px 0 6px;
}

.result-content p {
  color: #78869a;
  font-size: 12px;
  line-height: 1.6;
  margin: 0;
}


/* =====================================================
   AYUDA
===================================================== */

.help-section {
  max-width: 590px;
  margin: 25px auto 0;
  padding: 19px 21px;
  background: #edf3f9;
  border: 1px solid #e2ebf4;
  border-radius: 13px;
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.help-icon {
  color: #4776a6;
  display: flex;
  margin-top: 2px;
}

.help-section strong {
  color: #355575;
  font-size: 12px;
}

.help-section p {
  color: #74869b;
  font-size: 11px;
  line-height: 1.7;
  margin: 5px 0 0;
}


/* =====================================================
   FOOTER
===================================================== */

.page-footer {
  position: relative;
  z-index: 1;
  background: #ffffff;
  border-top: 1px solid #e8edf4;
  padding: 25px 20px;
  text-align: center;
}

.footer-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #294968;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 1px;
}

.footer-logo span {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  background: #174a83;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
}

.page-footer p {
  color: #8793a3;
  font-size: 11px;
  margin: 10px 0 5px;
}

.footer-copy {
  color: #a4adba;
  font-size: 10px;
}


/* =====================================================
   RESPONSIVE
===================================================== */

@media (max-width: 600px) {

  .header-container {
    min-height: 70px;
    padding: 0 17px;
  }

  .back-link {
    font-size: 12px;
    gap: 5px;
  }

  .brand-logo {
    width: 37px;
    height: 37px;
  }

  .main-content {
    padding: 48px 16px 40px;
  }

  .hero-section {
    margin-bottom: 27px;
  }

  .hero-section h1 {
    font-size: 34px;
  }

  .hero-description {
    font-size: 13px;
  }

  .hero-badge {
    font-size: 8px;
    padding: 8px 11px;
  }

  .consultation-card {
    padding: 26px 21px;
    border-radius: 16px;
  }

  .card-heading h2 {
    font-size: 19px;
  }

  .document-card {
    padding: 13px;
    gap: 10px;
  }

  .document-info strong {
    font-size: 11px;
  }

  .document-info span {
    font-size: 10px;
  }

  .document-info small {
    font-size: 9px;
  }

  .help-section {
    padding: 16px;
  }

}

</style>
