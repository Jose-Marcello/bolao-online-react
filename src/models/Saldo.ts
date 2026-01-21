/**
 * Interface para representar o Saldo de um apostador.
 * Alinhado com SaldoDto.cs do backend.
 */
export interface Saldo {
  id: string; 
  apostadorId: string; 
  valor: number;
  dataUltimaAtualizacao?: string; // No JSON do C# costuma vir como string ISO 8601
}