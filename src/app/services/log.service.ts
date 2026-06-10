import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LogService {
  private localstackUrl = '/localstack';

  constructor(private http: HttpClient) { }

  getLogGroups(): Observable<any> {
    const amzDate = new Date().toISOString().replace(/[:\-]|\.\d{3}/g, '');
    const dateStamp = amzDate.substring(0, 8);
    
    return this.http.post(this.localstackUrl, {}, {
      headers: {
        'X-Amz-Target': 'Logs_20140328.DescribeLogGroups',
        'Content-Type': 'application/x-amz-json-1.1',
        'X-Amz-Date': amzDate,
        'Authorization': `AWS4-HMAC-SHA256 Credential=test/${dateStamp}/us-east-1/logs/aws4_request, SignedHeaders=content-type;host;x-amz-date;x-amz-target, Signature=dummy`
      }
    });
  }
}
