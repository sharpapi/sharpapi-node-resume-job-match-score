const { SharpApiResumeJobMatchScoreService } = require('../src');
const { version } = require('../package.json');

describe('SharpApiResumeJobMatchScoreService', () => {
  const response = { data: { status_url: 'https://sharpapi.com/api/v1/hr/resume_job_match_score/job/status/abc' } };
  const jobDescription = 'Senior PHP Developer with 5+ years of Laravel and MySQL experience.';

  test('posts the resume and job description to /hr/resume_job_match_score and returns the status URL', async () => {
    const service = new SharpApiResumeJobMatchScoreService('test-api-key');
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    const statusUrl = await service.resumeJobMatchScore('/tmp/resume.pdf', jobDescription);

    expect(makeRequest).toHaveBeenCalledWith(
      'POST',
      '/hr/resume_job_match_score',
      { job_description: jobDescription, content: jobDescription },
      '/tmp/resume.pdf'
    );
    expect(statusUrl).toBe(response.data.status_url);
  });

  test('sends language and context when given', async () => {
    const service = new SharpApiResumeJobMatchScoreService('test-api-key');
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    await service.resumeJobMatchScore('/tmp/resume.pdf', jobDescription, 'English', 'EMPHASIZE: skills');

    expect(makeRequest).toHaveBeenCalledWith(
      'POST',
      '/hr/resume_job_match_score',
      {
        job_description: jobDescription,
        content: jobDescription,
        language: 'English',
        context: 'EMPHASIZE: skills',
      },
      '/tmp/resume.pdf'
    );
  });

  test('sends the package version in the User-Agent', () => {
    const service = new SharpApiResumeJobMatchScoreService('test-api-key');

    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-resume-job-match-score/${version}`);
  });
});
