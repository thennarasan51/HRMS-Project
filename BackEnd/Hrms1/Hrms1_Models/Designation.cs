using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace Hrms1.Hrms1_Models;

public partial class Designation
{
    public int DesId { get; set; }

    public int? CorId { get; set; }

    public int? BranchId { get; set; }

    public int? DeptId { get; set; }

    public int? SubdepId { get; set; }

    public string DesCode { get; set; } = null!;

    public string DesName { get; set; } = null!;

    public string DesLevel { get; set; } = null!;

    public string Description { get; set; } = null!;

    public bool? DesStatus { get; set; }

    public DateTime? CreatedOn { get; set; }
    [JsonIgnore]

    public virtual Branch? Branch { get; set; }
    [JsonIgnore]

    public virtual Corporate? Cor { get; set; }
    [JsonIgnore]

    public virtual Department? Dept { get; set; }

    public virtual ICollection<EmployeeBasic> EmployeeBasics { get; set; } = new List<EmployeeBasic>();

    public virtual ICollection<Position> Positions { get; set; } = new List<Position>();
    [JsonIgnore]

    public virtual SubDepartment? Subdep { get; set; }
}
