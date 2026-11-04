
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
   RESET Y GENERAL
===================================================== */

* {
  box-sizing: border-box;
}

.constancia-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #f4f8fc, #eaf2fb);
  color: #26384d;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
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
  top: 130px;
  left: -230px;
}

.decoration-two {
  width: 360px;
  height: 360px;
  background: rgba(37, 99, 235, 0.035);
  bottom: 30px;
  right: -200px;
}

/* =====================================================
   HEADER
===================================================== */

.page-header {
  position: relative;
  z-index: 2;
  background: linear-gradient(135deg, #123b68, #174a83, #2869aa);
  color: white;
  box-shadow: 0 5px 20px rgba(15, 48, 82, 0.12);
}

.header-container {
  max-width: 1180px;
  min-height: 105px;
  margin: auto;
  padding: 20px 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.88);
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.25s ease;
}

.back-link:hover {
  color: white;
  transform: translateX(-4px);
}

.back-icon {
  font-size: 23px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-logo {
  width: 48px;
  height: 48px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.12);
  color: white;
  font-size: 18px;
  font-weight: 900;
  letter-spacing: 1px;
}

.brand-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.brand-info strong {
  color: white;
  font-size: 17px;
  letter-spacing: 1.5px;
}

.brand-info span {
  color: rgba(255, 255, 255, 0.72);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 2px;
}

/* =====================================================
   CONTENIDO PRINCIPAL
===================================================== */

.main-content {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 65px 24px 55px;
  position: relative;
  z-index: 1;
  flex: 1;
}

/* =====================================================
   PRESENTACION
===================================================== */

.hero-section {
  text-align: center;
  margin-bottom: 38px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 9px 16px;
  border: 1px solid #cbdced;
  border-radius: 30px;
  background: #e8f1fb;
  color: #41658d;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.2px;
}

.badge-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #2869aa;
  box-shadow: 0 0 0 4px rgba(40, 105, 170, 0.10);
}

.hero-section h1 {
  margin: 22px 0 12px;
  color: #17385f;
  font-size: clamp(34px, 5vw, 46px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -1.5px;
}

.hero-section h1 span {
  color: #2869aa;
}

.hero-description {
  max-width: 550px;
  margin: auto;
  color: #718096;
  font-size: 14px;
  line-height: 1.8;
}

/* =====================================================
   TARJETA PRINCIPAL
===================================================== */

.consultation-card {
  width: 100%;
  max-width: 650px;
  margin: auto;
  padding: 40px;
  border: 1px solid #e0e8f1;
  border-radius: 20px;
  background: #ffffff;
  box-shadow: 0 15px 40px rgba(23, 56, 95, 0.09);
  transition: box-shadow 0.25s ease;
}

.card-icon {
  width: 65px;
  height: 65px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 22px;
  border: 1px solid #dce8f5;
  border-radius: 17px;
  background: #edf4fc;
  color: #245e9d;
}

.card-heading h2 {
  margin: 0 0 10px;
  color: #17385f;
  font-size: 22px;
  font-weight: 800;
}

.card-heading p {
  margin: 0 0 30px;
  color: #78869a;
  font-size: 13px;
  line-height: 1.8;
}

/* =====================================================
   FORMULARIO
===================================================== */

.form-group {
  margin-bottom: 22px;
}

.form-group label {
  display: block;
  margin-bottom: 9px;
  color: #263d58;
  font-size: 13px;
  font-weight: 750;
}

.input-wrapper {
  height: 56px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border: 1px solid #d8e1ec;
  border-radius: 11px;
  background: #ffffff;
  transition: all 0.25s ease;
}

.input-wrapper:focus-within {
  border-color: #2869aa;
  box-shadow: 0 0 0 4px rgba(40, 105, 170, 0.10);
}

.input-wrapper.input-error {
  border-color: #dc5555;
  box-shadow: 0 0 0 3px rgba(220, 85, 85, 0.08);
}

.input-icon {
  display: flex;
  align-items: center;
  margin-right: 13px;
  color: #8998aa;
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
  opacity: 0.6;
}

.clear-input {
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 50%;
  background: #f1f5f9;
  color: #718096;
  font-size: 22px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.clear-input:hover {
  background: #e2eaf3;
  color: #174a83;
}

.input-help {
  display: block;
  margin-top: 9px;
  color: #929eae;
  font-size: 11px;
  line-height: 1.5;
}

.error-message {
  display: block;
  margin-top: 9px;
  color: #d34b4b;
  font-size: 11px;
  font-weight: 600;
}

/* =====================================================
   BOTON DE CONSULTA
===================================================== */

.search-button {
  width: 100%;
  min-height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  border: none;
  border-radius: 11px;
  background: linear-gradient(100deg, #174a83, #2869aa);
  color: #ffffff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 750;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(23, 74, 131, 0.17);
  transition: all 0.25s ease;
}

.search-button:hover:not(:disabled) {
  background: linear-gradient(100deg, #123b68, #174a83);
  transform: translateY(-2px);
  box-shadow: 0 9px 22px rgba(23, 74, 131, 0.23);
}

.search-button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
}

.spinner {
  width: 19px;
  height: 19px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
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
  margin-top: 30px;
  padding: 27px 0 5px;
  text-align: center;
  animation: appear 0.3s ease;
}

@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(9px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.result-divider {
  height: 1px;
  margin-bottom: 28px;
  background: #e6edf4;
}

.result-status-icon {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  border-radius: 50%;
}

.pending-icon {
  background: #fff5df;
  color: #b7791f;
}

.success-icon {
  background: #e4f6ed;
  color: #16845a;
}

.status-label {
  display: inline-block;
  margin-bottom: 12px;
  font-size: 10px;
  font-weight: 850;
  letter-spacing: 1.3px;
}

.pending-label {
  color: #b7791f;
}

.success-label {
  color: #16845a;
}

.result-box h3 {
  margin: 0 0 11px;
  color: #203954;
  font-size: 20px;
  font-weight: 800;
}

.result-box > p {
  max-width: 440px;
  margin: 0 auto 22px;
  color: #78869a;
  font-size: 13px;
  line-height: 1.8;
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
  gap: 12px;
  margin-top: 20px;
  padding: 16px;
  border: 1px solid #dce8f5;
  border-radius: 12px;
  background: #f1f7ff;
  color: #536b85;
  font-size: 12px;
  line-height: 1.7;
  text-align: left;
}

.notice-icon {
  width: 21px;
  height: 21px;
  min-width: 21px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #dce9f8;
  color: #245e9d;
  font-size: 12px;
  font-weight: 800;
}

/* =====================================================
   DOCUMENTO
===================================================== */

.document-card {
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 25px 0 18px;
  padding: 19px;
  border: 1px solid #dce5ef;
  border-radius: 14px;
  background: linear-gradient(135deg, #fbfdff, #f3f7fc);
  text-align: left;
  transition: all 0.25s ease;
}

.document-card:hover {
  border-color: #bfd3e8;
  box-shadow: 0 6px 18px rgba(23, 74, 131, 0.07);
}

.document-icon {
  width: 52px;
  height: 52px;
  min-width: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #dce8f5;
  border-radius: 12px;
  background: #eaf2fb;
  color: #2869aa;
}

.document-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.document-info strong {
  color: #29425e;
  font-size: 13px;
  font-weight: 800;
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
  width: 27px;
  height: 27px;
  min-width: 27px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #e3f5eb;
  color: #16845a;
  font-size: 14px;
  font-weight: 900;
}

/* =====================================================
   DESCARGAR CONSTANCIA
===================================================== */

.download-button {
  width: 100%;
  min-height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  border-radius: 11px;
  background: linear-gradient(100deg, #174a83, #2869aa);
  color: #ffffff;
  text-decoration: none;
  font-size: 14px;
  font-weight: 750;
  box-shadow: 0 6px 16px rgba(23, 74, 131, 0.16);
  transition: all 0.25s ease;
}

.download-button:hover {
  background: linear-gradient(100deg, #123b68, #174a83);
  transform: translateY(-2px);
  box-shadow: 0 9px 20px rgba(23, 74, 131, 0.22);
}

/* =====================================================
   ERRORES
===================================================== */

.result-error {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  padding: 23px 0 0;
  border-top: 1px solid #e6edf4;
  text-align: left;
}

.result-icon {
  width: 39px;
  height: 39px;
  min-width: 39px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 17px;
  font-weight: 900;
}

.error-icon {
  background: #fff0f0;
  color: #d34b4b;
}

.result-content {
  flex: 1;
}

.result-content h3 {
  margin: 2px 0 7px;
  color: #203954;
  font-size: 15px;
  font-weight: 800;
}

.result-content p {
  margin: 0;
  color: #78869a;
  font-size: 12px;
  line-height: 1.7;
}

/* =====================================================
   AYUDA
===================================================== */

.help-section {
  max-width: 650px;
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin: 24px auto 0;
  padding: 21px;
  border: 1px solid #dce8f5;
  border-radius: 14px;
  background: #edf4fb;
}

.help-icon {
  display: flex;
  align-items: center;
  margin-top: 2px;
  color: #4776a6;
}

.help-section strong {
  color: #355575;
  font-size: 13px;
  font-weight: 800;
}

.help-section p {
  margin: 6px 0 0;
  color: #74869b;
  font-size: 12px;
  line-height: 1.7;
}

/* =====================================================
   FOOTER
===================================================== */

.page-footer {
  position: relative;
  z-index: 1;
  padding: 28px 20px;
  border-top: 1px solid #e0e8f1;
  background: #ffffff;
  text-align: center;
}

.footer-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  color: #294968;
  font-size: 13px;
  font-weight: 850;
  letter-spacing: 1.2px;
}

.footer-logo span {
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 7px;
  background: #174a83;
  color: #ffffff;
  font-size: 10px;
}

.page-footer p {
  margin: 11px 0 6px;
  color: #8793a3;
  font-size: 11px;
}

.footer-copy {
  color: #a4adba;
  font-size: 10px;
}

/* =====================================================
   RESPONSIVE
===================================================== */

@media (max-width: 768px) {
  .main-content {
    padding: 48px 20px 42px;
  }

  .consultation-card {
    padding: 30px;
  }

  .hero-section {
    margin-bottom: 30px;
  }
}

@media (max-width: 600px) {
  .header-container {
    min-height: 75px;
    padding: 14px 17px;
  }

  .back-link {
    gap: 5px;
    font-size: 11px;
  }

  .brand {
    gap: 8px;
  }

  .brand-logo {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    font-size: 15px;
  }

  .brand-info strong {
    font-size: 14px;
  }

  .brand-info span {
    font-size: 8px;
  }

  .main-content {
    padding: 42px 15px 35px;
  }

  .hero-section {
    margin-bottom: 26px;
  }

  .hero-section h1 {
    margin-top: 19px;
    font-size: 35px;
  }

  .hero-description {
    font-size: 12px;
  }

  .hero-badge {
    padding: 8px 11px;
    font-size: 8px;
  }

  .consultation-card {
    padding: 25px 19px;
    border-radius: 16px;
  }

  .card-icon {
    width: 55px;
    height: 55px;
  }

  .card-heading h2 {
    font-size: 19px;
  }

  .card-heading p {
    font-size: 12px;
  }

  .input-wrapper {
    height: 52px;
    padding: 0 12px;
  }

  .search-button,
  .download-button {
    min-height: 51px;
    font-size: 13px;
  }

  .document-card {
    gap: 10px;
    padding: 13px;
  }

  .document-icon {
    width: 43px;
    height: 43px;
    min-width: 43px;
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
    gap: 11px;
  }

  .help-section p {
    font-size: 11px;
  }

  .result-box h3 {
    font-size: 17px;
  }

  .result-box > p {
    font-size: 12px;
  }

  .page-footer {
    padding: 23px 15px;
  }
}

@media (max-width: 380px) {
  .brand-info {
    display: none;
  }

  .consultation-card {
    padding: 22px 16px;
  }

  .hero-section h1 {
    font-size: 31px;
  }
}


</style>
