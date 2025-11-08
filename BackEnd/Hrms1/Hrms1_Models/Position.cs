using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace Hrms1.Hrms1_Models;

public partial class Position
{
    public int PosId { get; set; }

    public int? CorId { get; set; }

    public int? BranchId { get; set; }

    public int? DeptId { get; set; }

    public int? SubdepId { get; set; }

    public int? DesId { get; set; }

    public string PosCode { get; set; } = null!;

    public string PosName { get; set; } = null!;

    public string? Description { get; set; }

    public bool? PosStatus { get; set; }

    public DateTime? CreatedOn { get; set; }
    [JsonIgnore]

    public virtual Branch? Branch { get; set; }
    [JsonIgnore]

    public virtual Corporate? Cor { get; set; }
    [JsonIgnore]

    public virtual Department? Dept { get; set; }
    [JsonIgnore]

    public virtual Designation? Des { get; set; }

    public virtual ICollection<EmployeeBasic> EmployeeBasics { get; set; } = new List<EmployeeBasic>();
    [JsonIgnore]

    public virtual SubDepartment? Subdep { get; set; }
}
