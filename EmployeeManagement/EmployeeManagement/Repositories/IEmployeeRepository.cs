using EmployeeManagement.Models;

namespace EmployeeManagement.Repositories
{
    public interface IEmployeeRepository
    {
        // Interface for Employee Repository to define CRUD operations
        //Create
        Task AddEmployeeAsync(Employee employee);

        //Read
        Task<IEnumerable<Employee>> GetAllAsync();
        Task<Employee?> GetByIdAsync(int id);
        
        //Update
        Task UpdateEmployeeAsync(Employee employee);

        //Delete
        Task DeleteEmployeeAsync(int id);

    }
}
