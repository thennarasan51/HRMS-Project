

using System.Text.Json;
using Helper.AspNetCore.CRUD;
using Helper.AspNetCore.Db.Instance;
using Helper.AspNetCore.manual;
using Hrms1.Hrms1_Models;
using Microsoft.EntityFrameworkCore;

public class GetEmployeeService
{

    // Get All or Single Branch


    #region GetAll Entry Sheet Method
    /// <summary>
    /// Retrieves all records or a specific records by ID.
    /// </summary>
    public async Task GetAll_Entrysheet(HttpContext httpContext, HrmsContext HrmsContext)
    {
        var Response = new JsonStructure();

        try
        {
            // Read the request body as a JSON document
            var requestBody = await new StreamReader(httpContext.Request.Body).ReadToEndAsync();
            var jsonData = JsonDocument.Parse(requestBody);

            // Try to get the "Requestlogid" from the JSON as an integer
            if (jsonData.RootElement.TryGetProperty("Emp_Id", out JsonElement EmployeeElement) &&
                EmployeeElement.TryGetInt32(out int Emp_Id))
            {
                var Employeelog = (await new CRUD().Read<EmployeeBasic>(HrmsContext)).Where(c => c.EmpId == Emp_Id).FirstOrDefault();

                object _params = new
                {
                    // FromDate = Requestlog?.Effectivefrom!.Value.AddDays(1 - Requestlog.Effectivefrom!.Value.Day).ToString("yyyy-MM-dd"),
                    // ToDate = Requestlog?.Effectiveto!.Value.ToString("yyyy-MM-dd"),
                    Emp_ID = Employeelog?.EmpId
                };
                var Validatelist = await new DataBaseAccess().ExecuteStoredProcedureAsync("sp_EmployeeList", _params, HrmsContext);

                var SpRespnse = Validatelist != null && Validatelist.Any() ? (object)new
                {
                    V_Employeelist = Validatelist.Count >= 1 ? Validatelist[0] : null,
                    // V_Corporateview = Validatelist.Count >= 2 ? Validatelist[1] : null

                } : "No data found.";
                if (Emp_Id >= 0)
                {



                    Response.Result = true;
                    Response.ErrorCode = null;
                    Response.Message = "Data retrieved successfully";
                    Response.Data = new
                    {

                        // V_DateValidation = (await new CRUD().Read<Corporate>(HrmsContext)).Where(c => c.CorId == Cor_Id).ToList(),
                        // V_TabValidation = (await new CRUD().Read<Corporate>(HrmsContext)).Where(c => c.CorId == Cor_Id).ToList(),

                        SP_Response = SpRespnse
                    };

                    httpContext.Response.StatusCode = 200;
                    await httpContext.Response.WriteAsJsonAsync(Response);
                }

            }
        }
        catch (Exception ex)// Exception handling
        {
            Response.Result = false;
            Response.ErrorCode = null;
            Response.Message = "Data retrieval unsuccessful";
            Response.Data = new
            {
                Data = ex.Message + "For More Details : -------" + ex.InnerException,
            };
            httpContext.Response.StatusCode = 500;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
    }

    // public async Task GetAll_Entrysheet(HttpContext httpContext, HrmsContext HrmsContext)
    // {
    //     var Response = new JsonStructure();

    //     try
    //     {
    //         // Read request body
    //         var requestBody = await new StreamReader(httpContext.Request.Body).ReadToEndAsync();
    //         var jsonData = JsonDocument.Parse(requestBody);

    //         // Extract Cor_Id
    //         int Cor_Id = 0;
    //         if (jsonData.RootElement.TryGetProperty("Cor_Id", out JsonElement CorporateElement))
    //         {
    //             CorporateElement.TryGetInt32(out Cor_Id);
    //         }

    //         // CASE 1: Cor_Id == 0 → return all corporates
    //         if (Cor_Id == 0)
    //         {
    //             var allCorporates = await new CRUD().Read<Corporate>(HrmsContext);

    //             // Call SP for all corporates (optional)
    //             object _params = new { Cor_ID = (int?)null }; // pass null for "all"
    //             var allSPData = await new DataBaseAccess().ExecuteStoredProcedureAsync("sp_HrmsList", _params, HrmsContext);

    //             Response.Result = true;
    //             Response.Message = "All corporates retrieved successfully";
    //             Response.Data = new
    //             {
    //                 V_CorporateView = allCorporates,
    //                 SP_Response = allSPData // returns entire SP result set
    //             };

    //             httpContext.Response.StatusCode = 200;
    //             await httpContext.Response.WriteAsJsonAsync(Response);
    //             return;
    //         }

    //         // CASE 2: Cor_Id > 0 → return single corporate + SP
    //         var corporate = (await new CRUD().Read<Corporate>(HrmsContext))
    //             .FirstOrDefault(c => c.CorId == Cor_Id);

    //         if (corporate == null)
    //         {
    //             Response.Result = false;
    //             Response.Message = "Corporate not found.";
    //             httpContext.Response.StatusCode = 404;
    //             await httpContext.Response.WriteAsJsonAsync(Response);
    //             return;
    //         }

    //         object spParams = new { Cor_ID = corporate.CorId };
    //         var spData = await new DataBaseAccess().ExecuteStoredProcedureAsync("sp_HrmsList", spParams, HrmsContext);

    //         Response.Result = true;
    //         Response.Message = "Corporate retrieved successfully";
    //         Response.Data = new
    //         {
    //             V_CorporateView = new List<Corporate> { corporate },
    //             SP_Response = spData // entire SP result set for that corporate
    //         };

    //         httpContext.Response.StatusCode = 200;
    //         await httpContext.Response.WriteAsJsonAsync(Response);
    //     }
    //     catch (Exception ex)
    //     {
    //         Response.Result = false;
    //         Response.Message = "Data retrieval unsuccessful";
    //         Response.Data = new
    //         {
    //             Error = ex.Message,
    //             Details = ex.InnerException?.Message
    //         };
    //         httpContext.Response.StatusCode = 500;
    //         await httpContext.Response.WriteAsJsonAsync(Response);
    //     }
    // }

    #endregion GetAll Entry Sheet Method this is basic example

    public async Task InsertCorporateSp(HttpContext httpContext, HrmsContext HrmsContext, Corporate corporate)
    {
        var Response = new JsonStructure();
        try
        {
            var exists = await HrmsContext.Corporates
                .AnyAsync(c => c.CorName == corporate.CorName);

            if (exists)
            {
                Response.Result = false;
                Response.ErrorCode = "DuplicateEntry";
                Response.Message = "Corporate data already exists.";
                Response.Data = new { corporate };
                await httpContext.Response.WriteAsJsonAsync(Response);
                return;
            }

            var _params = new
            {
                Cor_Name = corporate.CorName,
                Mob_No = corporate.MobNo,
                Cor_Address = corporate.CorAddress


            };
            var result = await new DataBaseAccess().ExecuteStoredProcedureAsync("sp_Insert_Corporate", _params, HrmsContext);
            // var insertedId = result?.FirstOrDefault()?[NewCorId];
            // await new CRUD().Create<Corporate>(HrmsContext, httpContext, corporate);
            Response.Result = true;
            Response.Message = "Corporate data inserted successfully Via Stored Procedure";
            Response.Data = new { corporate, SP_Result = result };
            httpContext.Response.StatusCode = 201;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
        catch (Exception ex)
        {
            Response.Result = false;
            Response.Message = "Corporate data insert unsuccessful";
            Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
            httpContext.Response.StatusCode = 500;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
    }


    public async Task UpdateCorporateSp(HttpContext httpContext, HrmsContext HrmsContext, Corporate corporate)
    {
        var Response = new JsonStructure();
        try
        {
            var exists = await HrmsContext.Corporates
                .AnyAsync(c => c.CorName == corporate.CorName && c.CorId != corporate.CorId);

            if (exists)
            {
                Response.Result = false;
                Response.ErrorCode = "DuplicateEntry";
                Response.Message = "Corporate name already exists.";
                Response.Data = new { corporate };
                await httpContext.Response.WriteAsJsonAsync(Response);
                return;
            }
            var _params = new
            {
                Cor_Id = corporate.CorId,
                Cor_Name = corporate.CorName,
                Mob_No = corporate.MobNo,
                Cor_Address = corporate.CorAddress

            };

            var result = await new DataBaseAccess().ExecuteStoredProcedureAsync("sp_Update_Corporate", _params, HrmsContext);

            // await new CRUD().Update<Corporate>(HrmsContext, httpContext, corporate);
            Response.Result = true;
            Response.Message = "Corporate data updated successfully using the SP";
            Response.Data = new { corporate, SP_Result = result };
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
        catch (Exception ex)
        {
            Response.Result = false;
            Response.Message = "Corporate data update unsuccessful";
            Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
            httpContext.Response.StatusCode = 500;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
    }

    // public async Task InsertMultipleSp(HttpContext httpContext, HrmsContext HrmsContext)
    // {
    //     var Response = new JsonStructure();
    //     try
    //     {
    //         var requestBody = await new StreamReader(httpContext.Request.Body).ReadToEndAsync();
    //         var corporate = JsonSerializer.Deserialize<List<Corporate>>(requestBody);

    //         if (corporate == null || corporate.Count == 0)
    //         {
    //             Response.Result = false;
    //             Response.Message = "No corporate data provided.";
    //             httpContext.Response.StatusCode = 400;
    //             await httpContext.Response.WriteAsJsonAsync(Response);
    //             return;

    //         }
    //         var exists = await HrmsContext.corporate
    //             .Where(c => corporate.Select(x => x.CorName).Contains(c.CorName))
    //             .Select(c => c.CorName)
    //             .ToListAsync();

    //         if (exists.Any())
    //         {
    //             Response.Result = false;
    //             Response.ErrorCode = "DuplicateEntry";
    //             Response.Message = "Corporate data already exists.";
    //             // Response.Data = new { corporate };
    //             await httpContext.Response.WriteAsJsonAsync(Response);
    //             return;
    //         }

    //         var _params = new
    //         {
    //             Cor_Name = corporate


    //         };
    //         var result = await new DataBaseAccess().ExecuteStoredProcedureAsync("sp_Insert_Corp_Branch", _params, HrmsContext);

    //         // await new CRUD().CreateMultiple<Corporate>(HrmsContext, httpContext, corporates);
    //         Response.Result = true;
    //         Response.Message = "Corporate data inserted successfully";
    //         // Response.Data = new { corporate };
    //         httpContext.Response.StatusCode = 201;
    //         await httpContext.Response.WriteAsJsonAsync(Response);
    //     }
    //     catch (Exception ex)
    //     {
    //         Response.Result = false;
    //         Response.Message = "Corporate data insert unsuccessful";
    //         Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
    //         httpContext.Response.StatusCode = 500;
    //         await httpContext.Response.WriteAsJsonAsync(Response);
    //     }
    // }

}
