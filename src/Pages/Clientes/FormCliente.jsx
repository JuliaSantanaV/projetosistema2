import { useEffect, useState } from "react";
import { api } from "../../Services/api";
import { toast } from "sonner";

export function FormCliente() {
  // Estado do formulário
  const [novoCliente, setNovoCliente] = useState({
    nomeFazenda: "",
    proprietario: "",
    whatsapp: "",
    gmail: "",
    cep: "",
  });

  // Estado da lista de clientes
  const [clientes, setClientes] = useState([]);

  // Carrega clientes do backend
  async function carregarClientes() {
    try {
      const res = await api.get("/clientes");
      setClientes(res.data);
    } catch (error) {
      toast.error("Erro ao carregar clientes.");
    }
  }

  // useEffect para carregar ao iniciar
  useEffect(() => {
    carregarClientes();
  }, []);

  // Submissão do formulário
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await api.post("/clientes", novoCliente);

      toast.success("Fazenda cadastrada com sucesso!");

      setNovoCliente({
        nomeFazenda: "",
        proprietario: "",
        whatsapp: "",
        gmail: "",
        cep: "",
      });

      // Atualiza lista de clientes
      carregarClientes();
    } catch {
      toast.error("Erro ao cadastrar cliente.");
    }
  }

  // Exclusão de cliente com toast de confirmação
  async function excluirCliente(id, nomeFazenda) {
    toast("Confirmar exclusão", {
      description: `Deseja realmente excluir ${nomeFazenda}?`,
      action: {
        label: "Excluir",
        onClick: async () => {
          try {
            await api.delete(`/clientes/${id}`);
            toast.success("Cliente removido com sucesso!");
            carregarClientes();
          } catch {
            toast.error("Erro ao excluir cliente.");
          }
        },
      },
      cancel: { label: "Cancelar" },
    });
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Formulário */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md mb-8 grid grid-cols-1 md:grid-cols-3 gap-4 items-end border border-gray-100"
      >
        <input
          required
          type="text"
          placeholder="Nome da Fazenda"
          className="border p-2 rounded-md"
          value={novoCliente.nomeFazenda}
          onChange={(e) =>
            setNovoCliente({ ...novoCliente, nomeFazenda: e.target.value })
          }
        />

        <input
          required
          type="text"
          placeholder="Proprietário"
          className="border p-2 rounded-md"
          value={novoCliente.proprietario}
          onChange={(e) =>
            setNovoCliente({ ...novoCliente, proprietario: e.target.value })
          }
        />

        <input
          required
          type="text"
          placeholder="WhatsApp"
          className="border p-2 rounded-md"
          value={novoCliente.whatsapp}
          onChange={(e) =>
            setNovoCliente({ ...novoCliente, whatsapp: e.target.value })
          }
        />

        <input
          required
          type="email"
          placeholder="Email"
          className="border p-2 rounded-md"
          value={novoCliente.gmail}
          onChange={(e) =>
            setNovoCliente({ ...novoCliente, gmail: e.target.value })
          }
        />

        <input
          required
          type="text"
          placeholder="CEP"
          className="border p-2 rounded-md"
          value={novoCliente.cep}
          onChange={(e) =>
            setNovoCliente({ ...novoCliente, cep: e.target.value })
          }
        />

        <button
          type="submit"
          className="bg-green-700 text-white font-bold py-2 px-4 rounded-md"
        >
          + Cadastrar Cliente
        </button>
      </form>

      {/* Lista de clientes (estilo produtos) */}
      <h1 className="text-3xl font-black text-green-800 mb-8 tracking-tighter">
        Lista de Clientes
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {clientes.map((cliente) => (
          <div
            key={cliente.id}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-start hover:shadow-md transition-shadow"
          >
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {cliente.nomeFazenda}
              </h2>
              <p className="text-gray-500 text-sm">
                Proprietário: {cliente.proprietario}
              </p>
              <p className="text-gray-500 text-sm">
                WhatsApp: {cliente.whatsapp}
              </p>
              <p className="text-gray-500 text-sm">Email: {cliente.gmail}</p>
              <p className="text-gray-500 text-sm">CEP: {cliente.cep}</p>
            </div>

            <button
              onClick={() => excluirCliente(cliente.id, cliente.nomeFazenda)}
              className="bg-red-50 text-red-600 px-3 py-1 rounded-md text-xs font-bold hover:bg-red-600 hover:text-white transition-all"
            >
              Excluir
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
