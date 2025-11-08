using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace Hrms1.Hrms1_Models;

public partial class EmployeeBasic
{
    public int EmpId { get; set; }

    public int? CorId { get; set; }

    public int? BranchId { get; set; }

    public int? DeptId { get; set; }

    public int? SubdepId { get; set; }

    public int? DesId { get; set; }

    public int? PosId { get; set; }

    public string EmpCode { get; set; } = null!;

    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public string FatherName { get; set; } = null!;

    public string Gender { get; set; } = null!;

    public DateTime? Dob { get; set; }

    public int? Age { get; set; }

    public string? MaritalStatus { get; set; }

    public string EmpMobNo { get; set; } = null!;

    public string? OfficialEmail { get; set; }

    public DateOnly? DateJoining { get; set; }

    public string BloodGroup { get; set; } = null!;

    public virtual ICollection<Account> Accounts { get; set; } = new List<Account>();
    [JsonIgnore]

    public virtual Branch? Branch { get; set; }
    [JsonIgnore]

    public virtual Corporate? Cor { get; set; }
    [JsonIgnore]

    public virtual Department? Dept { get; set; }
    [JsonIgnore]

    public virtual Designation? Des { get; set; }

    public virtual ICollection<EmployeePersonal> EmployeePersonals { get; set; } = new List<EmployeePersonal>();
    [JsonIgnore]

    public virtual Position? Pos { get; set; }
    [JsonIgnore]

    public virtual SubDepartment? Subdep { get; set; }
}
